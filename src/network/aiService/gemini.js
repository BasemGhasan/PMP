// src/services/gemini.js

import { GEMINI_API_KEY as RAW_KEY } from '@env';

const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

// Cache for API key
let GEMINI_KEY_CACHE = null;

// Ensure the API key is loaded before making requests
const getApiKey = async () => {
    if (GEMINI_KEY_CACHE) return GEMINI_KEY_CACHE;

    if (RAW_KEY && RAW_KEY.trim().length > 0) {
        GEMINI_KEY_CACHE = RAW_KEY.trim();
        return GEMINI_KEY_CACHE;
    }

    throw new Error("API key not loaded. Please check your .env setup.");
};

// Helper map to link chart titles to their specific data keys and friendly names.
const chartMetricMapping = {
    "Overall Compliance": { key: 'compliance_score', name: 'Process Compliance' },
    "Overall Quality": { key: 'quality_score', name: 'Code Quality' },
    "Overall Engagement": { key: 'engagement_score', name: 'Engagement' },
    "Story Completion %": { key: 'story_completion_percentage', name: 'Story Completion' },
    "Story Point Completion": { key: 'story_point_completion', name: 'Story Point Completion' },
    "Deviation (Estimated vs Actual)": { key: 'deviation_hours', name: 'Time Deviation' },
};

/**
 * A centralized client to interact with the Google Gemini API.
 */
const geminiApiClient = {
    /**
     * Generates a focused insight for a specific metric from sprint data.
     *
     * @param {object[]} sprintData - An array of sprint data objects, each must contain all scores.
     * @param {string} chartType - The title of the chart (e.g., "Process Compliance").
     * @returns {Promise<string>} A promise that resolves to the AI-generated insight text.
     */
    generateInsight: async (sprintData, chartType) => {
        const metric = chartMetricMapping[chartType];

        // 1. Client-side validation
        if (!metric) {
            throw new Error(`Validation Error: Invalid 'chartType' provided: ${chartType}.`);
        }
        if (!Array.isArray(sprintData) || sprintData.length === 0) {
            throw new Error("Validation Error: 'sprintData' must be a non-empty array.");
        }
        
        // Validate required fields based on chart type
        for (const sprint of sprintData) {
            if (sprint.sprint_number == null) {
                throw new Error(`Validation Error: Sprint object is missing required field 'sprint_number'.`);
            }
            
            // For story completion chart, only validate story_completion_percentage
            if (chartType === "Story Completion %") {
                if (sprint.story_completion_percentage == null) {
                    throw new Error(`Validation Error: Sprint object is missing required field 'story_completion_percentage'.`);
                }
            } else if (chartType === "Story Point Completion") {
                // For story point completion chart, only validate story_point_completion
                if (sprint.story_point_completion == null) {
                    throw new Error(`Validation Error: Sprint object is missing required field 'story_point_completion'.`);
                }
            } else if (chartType === "Deviation (Estimated vs Actual)") {
                // For deviation chart, only validate deviation_hours
                if (sprint.deviation_hours == null) {
                    throw new Error(`Validation Error: Sprint object is missing required field 'deviation_hours'.`);
                }
            } else {
                // For other charts, validate the three standard scores
                if (sprint.compliance_score == null || sprint.quality_score == null || sprint.engagement_score == null) {
                    throw new Error(`Validation Error: Sprint object is missing required fields (compliance_score, quality_score, engagement_score).`);
                }
            }
        }

        // 2. Construct a detailed and FOCUSED prompt.
        const isTeamData = sprintData[0].submittedCount !== undefined && sprintData[0].teamMembersCount !== undefined;

        const dataPoints = sprintData.map(s => {
            if (isTeamData) {
                return `Sprint ${s.sprintIdentifier}: ${s[metric.key]} (${s.submittedCount}/${s.teamMembersCount} members submitted)`;
            }
            return `Sprint ${s.sprint_number}: ${s[metric.key]}`;
        }).join(', ');

        const prompt = `
You are an expert project management analyst. Your task is to analyze the following sprint data for the '${metric.name}' metric and generate a single, concise, but analytical insight.

**Instructions:**
1. Always include the most recent score with its sprint reference.  
2. If there are at least 2 data points, calculate the percentage increase or decrease from the previous sprint to the most recent sprint.  
3. If there are 3 or more data points, identify the overall trend (increasing, decreasing, stable, or fluctuating).  
4. Comment on whether this change is normal, positive, or concerning. Provide a short recommendation if applicable.  
${isTeamData ? "5. For team data, factor in submission counts '(X/Y members submitted)'. A high or low score with missing submissions should be highlighted as less reliable." : ""}
6. Keep the insight short (2–3 sentences max). Avoid repeating the raw data. Focus on analysis.
${chartType === "Deviation (Estimated vs Actual)" ? `
**Important: Understanding Time Deviation Values:**
- POSITIVE values (e.g., +5) mean tasks were OVER-ESTIMATED by that many hours (completed faster than estimated).
- NEGATIVE values (e.g., -5) mean tasks were UNDER-ESTIMATED by that many hours (took longer than estimated).
- Zero or near-zero values indicate accurate estimation.
- Consistent negative deviations suggest chronic under-estimation and potential overwork.
- Consistent positive deviations suggest over-estimation and potential capacity for more work.
` : ""}

**Data for ${metric.name}:**
- ${dataPoints}

**Example for 2 data points:**
"The most recent Process Compliance score was 82 in Sprint 5, up 6% from Sprint 4, indicating a positive short-term improvement."

**Example for 4+ data points:**
"Code Quality has improved steadily, rising by 12% overall across the last 4 sprints, showing a consistent upward trend."

**Now, generate a concise analytical insight with calculations and interpretation for ${metric.name}.**
`.trim();

        const requestBody = {
            contents: [
                {
                    parts: [
                        {
                            text: prompt,
                        },
                    ],
                },
            ],
        };

        // 3. Make the API call with retry logic.
        try {
            const insightText = await geminiApiClient.makeApiCallWithRetry(requestBody, chartType);
            return insightText;
        } catch (error) {
            // If all retries fail, return a user-friendly message.
            console.error(`Failed to generate insight for ${chartType} after multiple retries:`, error);
            return "AI insight is currently unavailable. Please try again later.";
        }
    },

    /**
     * Makes an API call with a retry mechanism.
     * @param {object} requestBody - The body of the request.
     * @param {string} chartType - The type of chart for logging purposes.
     * @param {number} retries - The number of retries.
     * @param {number} delay - The delay between retries.
     * @returns {Promise<string>} A promise that resolves to the insight text.
     */
    makeApiCallWithRetry: async (requestBody, chartType, retries = 3, delay = 1000) => {
        try {
            const key = await getApiKey(); // ✅ Ensure key is ready before calling

            const response = await fetch(`${API_URL}?key=${key}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });

            if (response.status === 429 && retries > 0) {
                console.warn(`Rate limit exceeded for ${chartType}. Retrying in ${delay}ms... (${retries} retries left)`);
                await new Promise(res => setTimeout(res, delay));
                return geminiApiClient.makeApiCallWithRetry(requestBody, chartType, retries - 1, delay * 2);
            }

            const responseData = await response.json();

            if (!response.ok) {
                const errorMessage = responseData?.error?.message || `API call failed with status: ${response.status}`;
                console.error(`API Error Details:`, {
                    status: response.status,
                    statusText: response.statusText,
                    errorMessage: errorMessage,
                    fullError: responseData?.error
                });
                throw new Error(errorMessage);
            }

            if (!responseData.candidates || responseData.candidates.length === 0) {
                throw new Error("No insight was generated by the API.");
            }

            return responseData.candidates[0].content.parts[0].text;
        } catch (error) {
            if (retries > 0) {
                console.warn(`API call failed for ${chartType}. Retrying in ${delay}ms... (${retries} retries left)`);
                await new Promise(res => setTimeout(res, delay));
                return geminiApiClient.makeApiCallWithRetry(requestBody, chartType, retries - 1, delay * 2);
            }
            throw error;
        }
    },
};

export default geminiApiClient;
