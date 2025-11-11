import { useState, useEffect } from 'react';
import { getAllSprintReports } from '../network/sprintReportsService';
import { getUsersInTeam, getUser } from '../network/usersService';
import { CONSTANTS, sprintsPerQuarter } from '../ui/design';

/**
 * Custom hook to process sprint report data for story point completion line chart
 * @param {string} selectedValue - Selected team member or team ID
 * @param {string} activeButton - Either 'member' or 'team' button state
 * @param {boolean} isTeamMember - Whether the current user is a team member
 * @param {string} userId - Current user ID (for team members)
 * @returns {object} Line chart data with story point completion
 */
export default function useStoryPointData(selectedValue, activeButton, isTeamMember, userId) {
    const [storyPointData, setStoryPointData] = useState({
        labels: [],
        datasets: [{ data: [] }],
    });
    const [sprintsWithMissingData, setSprintsWithMissingData] = useState([]);
    const [fullSprintData, setFullSprintData] = useState([]);

    useEffect(() => {
        const fetchAndProcessReports = async () => {
            const userIdToFetch = isTeamMember ? userId : selectedValue;
            
            if (!userIdToFetch) {
                setStoryPointData({
                    labels: [],
                    datasets: [{ data: [] }],
                });
                setSprintsWithMissingData([]);
                setFullSprintData([]);
                return;
            }

            try {
                // Fetch all sprint reports
                const allReports = await getAllSprintReports(50);
                
                if (!allReports || allReports.length === 0) {
                    setStoryPointData({
                        labels: [],
                        datasets: [{ data: [] }],
                    });
                    setSprintsWithMissingData([]);
                    setFullSprintData([]);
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
                
                allReports.forEach(report => {
                    const sprintId = report.sprintId;
                    
                    // Skip placeholder sprints
                    if (sprintId === CONSTANTS.CSV_UPLOAD_PLACEHOLDER_SPRINT_ID) {
                        return;
                    }

                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                        // Team view: sum story points for team members
                        let totalStoryPoints = 0;
                        let memberCount = 0;
                        const submittedMembers = new Set();

                        teamMembers.forEach(member => {
                            const memberUserId = member.userId?.toLowerCase();
                            if (memberUserId && report.members && report.members[memberUserId]) {
                                const memberData = report.members[memberUserId];
                                totalStoryPoints += memberData.totalStoryPoints || 0;
                                memberCount++;
                                submittedMembers.add(memberUserId);
                            }
                        });

                        if (memberCount > 0) {
                            sprintData[sprintId] = {
                                totalStoryPoints: totalStoryPoints,
                                submittedCount: submittedMembers.size,
                                teamMembersCount: teamMembersCount,
                            };
                        }
                    } else {
                        // Individual view: get specific user's story points
                        if (targetUserId && report.members && report.members[targetUserId]) {
                            const memberData = report.members[targetUserId];
                            sprintData[sprintId] = {
                                totalStoryPoints: memberData.totalStoryPoints || 0,
                            };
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
                    
                    // Create formatted data for AI insights
                    const formattedData = {
                        sprint_number: sprintId,
                        story_point_completion: data.totalStoryPoints,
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
                        story_point_completion: data.totalStoryPoints,
                    };
                    
                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                        formattedData.submittedCount = data.submittedCount || 0;
                        formattedData.teamMembersCount = data.teamMembersCount || 0;
                    }
                    
                    formattedSprintData.push(formattedData);
                    return label;
                });
                
                const chartData = sortedSprints.map(sprintId => sprintData[sprintId].totalStoryPoints);

                setStoryPointData({
                    labels: chartLabels,
                    datasets: [{ data: chartData }],
                });
                setSprintsWithMissingData(missingDataSprints);
                setFullSprintData(formattedSprintData);
            } catch (error) {
                console.error('Error fetching story point data:', error);
                setStoryPointData({
                    labels: [],
                    datasets: [{ data: [] }],
                });
                setSprintsWithMissingData([]);
                setFullSprintData([]);
            }
        };

        fetchAndProcessReports();
    }, [selectedValue, userId, isTeamMember, activeButton]);

    return { storyPointData, sprintsWithMissingData, fullSprintData };
}

