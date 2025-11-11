import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import Papa from 'papaparse';
import { CONSTANTS } from '../utils/constants';
import { createSprintReport } from '../network/sprintReportsService';
import { getUsers } from '../network/usersService';

/**
 * Custom hook for CSV upload and processing
 * Handles file selection, parsing, metric calculation, and Firestore write
 * 
 * @param {string} sprintId - The sprint identifier to use as the document ID
 * @returns {object} Hook state and methods
 */
export default function useCsvUpload(sprintId) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [warnings, setWarnings] = useState({ missingTickets: [], invalidRows: [], unmatchedUsers: [] });
    const [fileName, setFileName] = useState("");

    /**
     * Parse a numeric string (removes commas, whitespace) and return integer
     * Returns null if invalid
     */
    const parseNumericValue = (value) => {
        if (!value || value === '' || value === null || value === undefined) {
            return null;
        }

        // Remove commas and whitespace
        const cleaned = String(value).replace(/,/g, '').trim();

        // Parse to number
        const parsed = parseInt(cleaned, 10);

        // Validate: must be finite, non-negative number
        if (isNaN(parsed) || !isFinite(parsed) || parsed < 0) {
            return null;
        }

        // Check for suspiciously large values (> 1 year in seconds = 31,536,000)
        if (parsed > 31536000) {
            return null;
        }

        return parsed;
    };

    /**
     * Check if a row meets the completion criteria:
     * - Status is "Done" or "Closed" AND
     * - Resolution is not empty
     */
    const isRowComplete = (row) => {
        const status = row[CONSTANTS.CSV_COL_STATUS];
        const resolution = row[CONSTANTS.CSV_COL_RESOLUTION];

        // Check if status is Done or Closed
        const isValidStatus = status === CONSTANTS.CSV_STATUS_DONE ||
            status === CONSTANTS.CSV_STATUS_CLOSED;

        // Check if resolution is not empty
        const hasResolution = resolution && String(resolution).trim() !== '';

        // Both conditions must be true
        return isValidStatus && hasResolution;
    };

    /**
     * Process CSV data and compute metrics per assignee
     */
    const processCsvData = async (parsedData) => {
        // Validate that required columns exist
        const requiredColumns = [
            CONSTANTS.CSV_COL_STATUS,
            CONSTANTS.CSV_COL_RESOLUTION,
            CONSTANTS.CSV_COL_ISSUE_KEY,
            CONSTANTS.CSV_COL_ASSIGNEE,
            CONSTANTS.CSV_COL_ORIGINAL_ESTIMATE,
            CONSTANTS.CSV_COL_TIME_SPENT,
            CONSTANTS.CSV_COL_STORY_POINTS,
        ];

        const headers = parsedData.meta.fields || [];
        const missingColumns = requiredColumns.filter(col => !headers.includes(col));

        if (missingColumns.length > 0) {
            throw new Error(`${CONSTANTS.CSV_UPLOAD_ERROR_MISSING_COLUMNS}${missingColumns.join(', ')}`);
        }

        // Get all app users to match against CSV assignees
        const allUsers = await getUsers();
        const userIdMap = new Map(); // Map userId (from Jira) to user document

        allUsers.forEach(user => {
            if (user.userId) {
                userIdMap.set(user.userId.toLowerCase().trim(), user);
            }
        });

        // Data structures for processing
        const members = {}; // Keyed by assignee ID
        const missingTickets = []; // Issue keys with missing time data
        const invalidRows = []; // Rows with invalid/suspicious data
        const unmatchedUsers = new Set(); // CSV assignees not in the system

        // Process each row
        parsedData.data.forEach((row, index) => {
            // Skip empty rows
            if (!row || Object.keys(row).length === 0) {
                return;
            }

            const issueKey = row[CONSTANTS.CSV_COL_ISSUE_KEY];
            const assignee = row[CONSTANTS.CSV_COL_ASSIGNEE];
            const originalEstimateStr = row[CONSTANTS.CSV_COL_ORIGINAL_ESTIMATE];
            const timeSpentStr = row[CONSTANTS.CSV_COL_TIME_SPENT];
            const storyPointsStr = row[CONSTANTS.CSV_COL_STORY_POINTS];

            // Normalize assignee (use "(unassigned)" for empty assignees)
            const normalizedAssignee = assignee && String(assignee).trim() !== ''
                ? String(assignee).trim().toLowerCase()
                : "(unassigned)";

            // Check if this assignee matches any user in the system
            const matchedUser = userIdMap.get(normalizedAssignee);

            if (!matchedUser && normalizedAssignee !== "(unassigned)") {
                // Track unmatched users for warning
                unmatchedUsers.add(assignee || "(unassigned)");
            }

            // Only process rows for matched users
            if (!matchedUser) {
                return;
            }

            // Initialize member object if first time seeing this assignee
            if (!members[normalizedAssignee]) {
                members[normalizedAssignee] = {
                    totalEstimateSeconds: 0,
                    totalSpentSeconds: 0,
                    differenceSeconds: 0,
                    totalStoryPoints: 0,
                    completedStoryCount: 0,
                    totalStoryCount: 0,
                    completionPercentage: 0,
                    totalEstimateHours: 0,
                    totalSpentHours: 0,
                    differenceHours: 0,
                    incompleteStoryIds: [], // Track incomplete story Issue keys
                };
            }

            // Count this story as assigned to the user (regardless of status)
            members[normalizedAssignee].totalStoryCount += 1;

            // Check if row meets completion criteria
            const isCompleted = isRowComplete(row);
            
            if (!isCompleted) {
                // Row doesn't meet completion criteria
                // Track incomplete story Issue key
                if (issueKey && String(issueKey).trim() !== '') {
                    members[normalizedAssignee].incompleteStoryIds.push(String(issueKey).trim());
                }
                // Skip time tracking for incomplete stories
                return;
            }

            // Row is completed (Done/Closed with Resolution)
            // Parse numeric values
            const originalEstimate = parseNumericValue(originalEstimateStr);
            const timeSpent = parseNumericValue(timeSpentStr);
            const storyPoints = parseNumericValue(storyPointsStr) || 0; // Story points default to 0 if missing

            // Check for missing or invalid time tracking data
            if (originalEstimate === null || timeSpent === null) {
                // Missing time data for an eligible row
                if (issueKey && String(issueKey).trim() !== '') {
                    missingTickets.push(String(issueKey).trim());
                }
                // Skip this row from numeric calculations
                return;
            }

            // Accumulate values for this assignee
            members[normalizedAssignee].totalEstimateSeconds += originalEstimate;
            members[normalizedAssignee].totalSpentSeconds += timeSpent;
            members[normalizedAssignee].totalStoryPoints += storyPoints;
            members[normalizedAssignee].completedStoryCount += 1; // Count this story as completed
        });

        // Compute derived metrics (hours and differences) for each member
        Object.keys(members).forEach(assigneeId => {
            const member = members[assigneeId];

            // Calculate difference (estimate - actual)
            member.differenceSeconds = member.totalEstimateSeconds - member.totalSpentSeconds;

            // Convert to hours (rounded to 2 decimals)
            member.totalEstimateHours = parseFloat((member.totalEstimateSeconds / 3600).toFixed(2));
            member.totalSpentHours = parseFloat((member.totalSpentSeconds / 3600).toFixed(2));
            member.differenceHours = parseFloat((member.differenceSeconds / 3600).toFixed(2));
            
            // Calculate completion percentage (rounded to 2 decimals)
            member.completionPercentage = member.totalStoryCount > 0 
                ? parseFloat(((member.completedStoryCount / member.totalStoryCount) * 100).toFixed(2))
                : 0;
        });

        // Return processed data
        return {
            members,
            missingTickets,
            invalidRows,
            unmatchedUsers: Array.from(unmatchedUsers),
        };
    };

    /**
     * Read file content (works for both CSV and XLSX - papaparse handles both)
     */
    const readFileContent = async (fileUri) => {
        try {
            // Read file as UTF-8 string using expo-file-system
            const file = new FileSystem.File(fileUri);
            const fileContent = await file.text();
            return fileContent;
        } catch (error) {
            console.error("Error reading file:", error);
            throw new Error("Failed to read file content");
        }
    };

    /**
     * Parse CSV content using papaparse
     */
    const parseCsvContent = (content) => {
        return new Promise((resolve, reject) => {
            Papa.parse(content, {
                header: true, // First row is headers
                skipEmptyLines: true, // Skip empty lines
                trimHeaders: true, // Trim whitespace from headers
                complete: (results) => {
                    if (results.errors.length > 0) {
                        console.warn("CSV parse warnings:", results.errors);
                    }
                    resolve(results);
                },
                error: (error) => {
                    reject(error);
                },
            });
        });
    };

    /**
     * Main function to handle file selection and processing
     */
    const handleFileUpload = async () => {
        setIsProcessing(true);
        setError(null);
        setSuccess(false);
        setWarnings({ missingTickets: [], invalidRows: [], unmatchedUsers: [] });

        try {
            // Step 1: Pick file using expo-document-picker
            const result = await DocumentPicker.getDocumentAsync({
                type: ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
                copyToCacheDirectory: true,
            });

            // Check if user cancelled
            if (result.canceled) {
                return;
            }

            const file = result.assets[0];

            if (!file || !file.uri) {
                throw new Error(CONSTANTS.CSV_UPLOAD_ERROR_INVALID_FILE);
            }

            // Set filename in state
            setFileName(file.name || file.uri.split('/').pop());

            // Validate file type (CSV or XLSX)
            const lowerFileName = (file.name || "").toLowerCase();
            if (!lowerFileName.endsWith('.csv') && !lowerFileName.endsWith('.xlsx')) {
                throw new Error(CONSTANTS.CSV_UPLOAD_ERROR_INVALID_FILE);
            }


            // Step 2: Read file content
            const fileContent = await readFileContent(file.uri);

            if (!fileContent || fileContent.trim() === '') {
                throw new Error(CONSTANTS.CSV_UPLOAD_ERROR_NO_DATA);
            }

            // Step 3: Parse CSV
            const parsedData = await parseCsvContent(fileContent);

            if (!parsedData.data || parsedData.data.length === 0) {
                throw new Error(CONSTANTS.CSV_UPLOAD_ERROR_NO_DATA);
            }

            // Step 4: Process data and compute metrics
            const processedData = await processCsvData(parsedData);

            // Check if any users were matched
            if (Object.keys(processedData.members).length === 0) {
                throw new Error(CONSTANTS.CSV_WARNING_NO_MATCHING_USERS);
            }

            // Step 5: Write to Firestore
            const reportData = {
                members: processedData.members,
                missingTickets: processedData.missingTickets,
            };

            // Use the sprint ID passed from the screen
            await createSprintReport(sprintId, reportData);

            // Step 6: Set success state and warnings
            setSuccess(true);
            setWarnings({
                missingTickets: processedData.missingTickets,
                invalidRows: processedData.invalidRows,
                unmatchedUsers: processedData.unmatchedUsers,
            });

            // ✅ Return file info so UI can display correct name
            return { name: file.name || file.uri.split('/').pop() };

        } catch (err) {
            // Handle cancellation gracefully
            if (err.message && err.message.includes('User cancelled')) {
                // User cancelled, don't show error
                console.log("User cancelled file selection");
            } else {
                // Set error state
                console.error("CSV upload error:", err);
                setError(err.message || CONSTANTS.CSV_UPLOAD_ERROR_PARSE_FAILED);
            }
        } finally {
            setIsProcessing(false);
        }
    };

    /**
 * Reset hook state
 * @param {boolean} fullReset - if true, clears everything (including warnings)
 */
    const reset = (fullReset = false) => {
        setIsProcessing(false);
        setError(null);
        setSuccess(false);

        if (fullReset) {
            setWarnings({ missingTickets: [], invalidRows: [], unmatchedUsers: [] });
        }
    };

    return {
        isProcessing,
        error,
        success,
        warnings,
        handleFileUpload,
        reset,
        fileName,
    };


}
