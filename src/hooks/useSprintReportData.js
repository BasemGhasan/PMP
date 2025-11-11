import { useState, useEffect } from 'react';
import { getAllSprintReports } from '../network/sprintReportsService';
import { getUsersInTeam, getUser } from '../network/usersService';
import { CONSTANTS, sprintsPerQuarter } from '../ui/design';

/**
 * Custom hook to process sprint report data for bar charts
 * @param {string} selectedValue - Selected team member or team ID
 * @param {string} activeButton - Either 'member' or 'team' button state
 * @param {boolean} isTeamMember - Whether the current user is a team member
 * @param {string} userId - Current user ID (for team members)
 * @returns {object} Bar chart data with story completion percentages
 */
export default function useSprintReportData(selectedValue, activeButton, isTeamMember, userId) {
    const [storyCompletionData, setStoryCompletionData] = useState({
        labels: [],
        datasets: [{ data: [] }],
    });
    const [sprintsWithMissingData, setSprintsWithMissingData] = useState([]);
    const [fullSprintData, setFullSprintData] = useState([]);
    const [incompleteStoryIds, setIncompleteStoryIds] = useState([]);

    useEffect(() => {
        const fetchAndProcessReports = async () => {
            const userIdToFetch = isTeamMember ? userId : selectedValue;
            
            if (!userIdToFetch) {
                setStoryCompletionData({
                    labels: [],
                    datasets: [{ data: [] }],
                });
                setSprintsWithMissingData([]);
                setFullSprintData([]);
                setIncompleteStoryIds([]);
                return;
            }

            try {
                // Fetch all sprint reports
                const allReports = await getAllSprintReports(50);
                
                if (!allReports || allReports.length === 0) {
                    setStoryCompletionData({
                        labels: [],
                        datasets: [{ data: [] }],
                    });
                    setSprintsWithMissingData([]);
                    setFullSprintData([]);
                    setIncompleteStoryIds([]);
                    return;
                }

                // Get target userId for individual view
                let targetUserId = null;
                if (activeButton !== CONSTANTS.BUTTON_STATE_TEAM || isTeamMember) {
                    const userData = await getUser(userIdToFetch);
                    if (userData && userData.userId) {
                        targetUserId = userData.userId.toLowerCase();
                    }
                }

                // Get team members if in team view
                let teamMembers = [];
                let teamMembersCount = 0;
                if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                    teamMembers = await getUsersInTeam(userIdToFetch);
                    teamMembersCount = teamMembers.length;
                }

                // Process sprint reports
                const sprintData = {};
                const allIncompleteIds = []; // Collect all incomplete story IDs
                
                allReports.forEach(report => {
                    const sprintId = report.sprintId;
                    
                    // Skip placeholder sprints
                    if (sprintId === CONSTANTS.CSV_UPLOAD_PLACEHOLDER_SPRINT_ID) {
                        return;
                    }

                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                        // Team view: calculate average completion for team members
                        let totalCompletion = 0;
                        let memberCount = 0;
                        const submittedMembers = new Set();

                        teamMembers.forEach(member => {
                            const memberUserId = member.userId?.toLowerCase();
                            if (memberUserId && report.members && report.members[memberUserId]) {
                                const memberData = report.members[memberUserId];
                                totalCompletion += memberData.completionPercentage || 0;
                                memberCount++;
                                submittedMembers.add(memberUserId);
                                
                                // Collect incomplete story IDs for this team member
                                if (memberData.incompleteStoryIds && Array.isArray(memberData.incompleteStoryIds)) {
                                    allIncompleteIds.push(...memberData.incompleteStoryIds);
                                }
                            }
                        });

                        if (memberCount > 0) {
                            sprintData[sprintId] = {
                                completionPercentage: totalCompletion / memberCount,
                                submittedCount: submittedMembers.size,
                                teamMembersCount: teamMembersCount,
                            };
                        }
                    } else {
                        // Individual view: get specific user's completion
                        if (targetUserId && report.members && report.members[targetUserId]) {
                            const memberData = report.members[targetUserId];
                            sprintData[sprintId] = {
                                completionPercentage: memberData.completionPercentage || 0,
                            };
                            
                            // Collect incomplete story IDs for this individual user
                            if (memberData.incompleteStoryIds && Array.isArray(memberData.incompleteStoryIds)) {
                                allIncompleteIds.push(...memberData.incompleteStoryIds);
                            }
                        }
                    }
                });

                // Sort sprints and get latest ones
                const sortedSprints = Object.keys(sprintData)
                    .sort((a, b) => {
                        return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
                    })
                    .slice(-sprintsPerQuarter);

                // Track sprints with missing data
                const missingDataSprints = [];

                // Format data for chart and AI insights
                const formattedSprintData = [];
                const chartLabels = sortedSprints.map(sprintId => {
                    const data = sprintData[sprintId];
                    
                    // Create formatted data for AI insights (similar to other charts)
                    const formattedData = {
                        sprint_number: sprintId,
                        story_completion_percentage: data.completionPercentage,
                    };
                    
                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                        const submittedCount = data.submittedCount || 0;
                        const totalCount = data.teamMembersCount || 0;
                        
                        formattedData.submittedCount = submittedCount;
                        formattedData.teamMembersCount = totalCount;
                        
                        // Track sprints with missing submissions
                        if (submittedCount < totalCount) {
                            missingDataSprints.push(sprintId);
                        }
                        
                        return `${sprintId} (${submittedCount}/${totalCount})`;
                    } else {
                        return sprintId;
                    }
                }).map((label, index) => {
                    const sprintId = sortedSprints[index];
                    const data = sprintData[sprintId];
                    
                    // Build formatted data object
                    const formattedData = {
                        sprint_number: activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember 
                            ? label 
                            : sprintId,
                        story_completion_percentage: data.completionPercentage,
                    };
                    
                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                        formattedData.submittedCount = data.submittedCount || 0;
                        formattedData.teamMembersCount = data.teamMembersCount || 0;
                    }
                    
                    formattedSprintData.push(formattedData);
                    return label;
                });
                
                const chartData = sortedSprints.map(sprintId => sprintData[sprintId].completionPercentage);

                setStoryCompletionData({
                    labels: chartLabels,
                    datasets: [{ data: chartData }],
                });
                setSprintsWithMissingData(missingDataSprints);
                setFullSprintData(formattedSprintData);
                setIncompleteStoryIds(allIncompleteIds); // Set the collected incomplete IDs
            } catch (error) {
                console.error('Error fetching sprint report data:', error);
                setStoryCompletionData({
                    labels: [],
                    datasets: [{ data: [] }],
                });
                setSprintsWithMissingData([]);
                setFullSprintData([]);
                setIncompleteStoryIds([]);
            }
        };

        fetchAndProcessReports();
    }, [selectedValue, userId, isTeamMember, activeButton]);

    return { storyCompletionData, sprintsWithMissingData, fullSprintData, incompleteStoryIds };
}
