import { useState, useEffect } from 'react';
import { getAllSprintReports } from '../network/sprintReportsService';
import { getUsersInTeam, getUser } from '../network/usersService';
import { CONSTANTS, sprintsPerQuarter } from '../ui/design';

export default function useDeviationData(selectedValue, activeButton, isTeamMember, userId) {
    const [processedData, setProcessedData] = useState({
        labels: [],
        data: [],
    });
    const [fullSprintData, setFullSprintData] = useState([]);

    useEffect(() => {
        const fetchAndProcessReports = async () => {
            const userIdToFetch = isTeamMember ? userId : selectedValue;

            if (!userIdToFetch) {
                setProcessedData({ labels: [], data: [] });
                setFullSprintData([]);
                return;
            }

            try {
                const allReports = await getAllSprintReports(50);

                if (!allReports || allReports.length === 0) {
                    setProcessedData({ labels: [], data: [] });
                    setFullSprintData([]);
                    return;
                }

                let targetUserId = null;
                if (activeButton !== CONSTANTS.BUTTON_STATE_TEAM || isTeamMember) {
                    const userData = await getUser(userIdToFetch);
                    if (userData && userData.userId) {
                        targetUserId = userData.userId.toLowerCase();
                    }
                }

                let teamMembers = [];
                if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                    teamMembers = await getUsersInTeam(userIdToFetch);
                }

                const sprintData = {};

                allReports.forEach(report => {
                    const sprintId = report.sprintId;
                    if (sprintId === CONSTANTS.CSV_UPLOAD_PLACEHOLDER_SPRINT_ID) {
                        return;
                    }

                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                        let totalDifference = 0;
                        let memberCount = 0;

                        teamMembers.forEach(member => {
                            const memberUserId = member.userId?.toLowerCase();
                            if (memberUserId && report.members && report.members[memberUserId]) {
                                const memberDiff = report.members[memberUserId].differenceHours || 0;
                                totalDifference += memberDiff;
                                memberCount++;
                            }
                        });

                        if (memberCount > 0) {
                            if (!sprintData[sprintId]) {
                                sprintData[sprintId] = { totalDifference: 0, count: 0 };
                            }
                            sprintData[sprintId].totalDifference += totalDifference;
                            sprintData[sprintId].count += memberCount;
                        }
                    } else {
                        if (targetUserId && report.members && report.members[targetUserId]) {
                            const memberData = report.members[targetUserId];
                            const memberDiff = memberData.differenceHours || 0;
                            if (!sprintData[sprintId]) {
                                sprintData[sprintId] = { totalDifference: 0, count: 0 };
                            }
                            sprintData[sprintId].totalDifference += memberDiff;
                            sprintData[sprintId].count++;
                        }
                    }
                });

                const sortedSprints = Object.keys(sprintData)
                    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
                    .slice(-sprintsPerQuarter);

                const chartLabels = sortedSprints;
                const chartData = sortedSprints.map(sprintId => {
                    const sprint = sprintData[sprintId];
                    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM) {
                        return sprint.totalDifference;
                    }
                    return sprint.count > 0 ? sprint.totalDifference / sprint.count : 0;
                });

                // Format data for AI insights
                const formattedSprintData = sortedSprints.map(sprintId => {
                    const sprint = sprintData[sprintId];
                    const deviationValue = activeButton === CONSTANTS.BUTTON_STATE_TEAM 
                        ? sprint.totalDifference 
                        : (sprint.count > 0 ? sprint.totalDifference / sprint.count : 0);
                    
                    return {
                        sprint_number: sprintId,
                        deviation_hours: deviationValue,
                    };
                });

                setProcessedData({
                    labels: chartLabels,
                    data: chartData,
                });
                setFullSprintData(formattedSprintData);
            } catch (error) {
                console.error('[useDeviationData] Error fetching deviation data:', error);
                setProcessedData({ labels: [], data: [] });
                setFullSprintData([]);
            }
        };

        fetchAndProcessReports();
    }, [selectedValue, userId, isTeamMember, activeButton]);

    return { ...processedData, fullSprintData };
}
