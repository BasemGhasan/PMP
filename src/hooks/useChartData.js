import { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectLogs } from '../store/slices/logsSlice';
import { getUsersInTeam } from '../network/usersService';
import { getFilteredLogsForChart } from '../network/logsService';
import { CONSTANTS, sprintsPerQuarter } from '../ui/design';

/**
 * Custom hook to process logs data for charts
 * @param {string} selectedValue - Selected team member or team ID
 * @param {string} activeButton - Either 'member' or 'team' button state
 * @param {boolean} isTeamMember - Whether the current user is a team member
 * @param {string} userId - Current user ID (for team members)
 * @returns {object} Chart data and sprint information
 */
export default function useChartData(selectedValue, activeButton, isTeamMember, userId) {
    const logs = useSelector(selectLogs);
    const [processedData, setProcessedData] = useState({
        complianceData: { labels: [], datasets: [{ data: [] }] },
        qualityData: { labels: [], datasets: [{ data: [] }] },
        engagementData: { labels: [], datasets: [{ data: [] }] },
        fullSprintData: [],
        sprintsWithMissingLogs: [],
    });

    useEffect(() => {
        const fetchAndProcessLogs = async () => {
            const userIdToFetch = isTeamMember ? userId : selectedValue;
            
            if (!userIdToFetch) {
                setProcessedData({
                    complianceData: { labels: [], datasets: [{ data: [] }] },
                    qualityData: { labels: [], datasets: [{ data: [] }] },
                    engagementData: { labels: [], datasets: [{ data: [] }] },
                    fullSprintData: [],
                    sprintsWithMissingLogs: [],
                });
                return;
            }

            let filteredLogs = [];
            let teamMembersCount = 0;

            if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
                const members = await getUsersInTeam(userIdToFetch);
                if (members.length > 0) {
                    // Use targeted Firestore query instead of filtering all logs in memory
                    const result = await getFilteredLogsForChart(userIdToFetch, activeButton, isTeamMember, members);
                    filteredLogs = result.logs;
                    teamMembersCount = result.teamMembersCount;
                }
            } else {
                // Use targeted Firestore query for individual user
                const result = await getFilteredLogsForChart(userIdToFetch, activeButton, isTeamMember);
                filteredLogs = result.logs;
            }

            // Aggregate logs by sprint
            const sprints = {};

            filteredLogs.forEach(log => {
                const sprintName = log.sprint;
                if (!sprints[sprintName]) {
                    sprints[sprintName] = {
                        compliance_score: 0,
                        quality_score: 0,
                        engagement_score: 0,
                        count: 0,
                        submittedBy: new Set(),
                    };
                }
                sprints[sprintName].compliance_score += log.complianceScore || 0;
                sprints[sprintName].quality_score += log.qualityScore || 0;
                sprints[sprintName].engagement_score += log.engagementScore || 0;
                sprints[sprintName].count++;
                sprints[sprintName].submittedBy.add(log.teamMember);
            });

            // Get latest sprints
            const latestSprints = Object.keys(sprints)
                .sort((a, b) => {
                    const sprintA = a.replace('Sprint ', '');
                    const sprintB = b.replace('Sprint ', '');
                    return sprintA.localeCompare(sprintB, undefined, { numeric: true, sensitivity: 'base' });
                })
                .slice(-sprintsPerQuarter);

            let sprintsWithMissingLogs = [];
            const formattedSprintData = latestSprints.map(sprintName => {
                const sprint = sprints[sprintName];
                const sprintIdentifier = sprintName.replace('Sprint ', '');

                if (activeButton === CONSTANTS.BUTTON_STATE_TEAM) {
                    const submittedCount = sprint.submittedBy.size;
                    if (submittedCount < teamMembersCount) {
                        sprintsWithMissingLogs.push(sprintIdentifier);
                    }
                    return {
                        sprint_number: `${sprintIdentifier} (${submittedCount}/${teamMembersCount})`,
                        sprintIdentifier,
                        submittedCount,
                        teamMembersCount,
                        compliance_score: sprint.compliance_score,
                        quality_score: sprint.quality_score,
                        engagement_score: sprint.engagement_score,
                    };
                } else {
                    return {
                        sprint_number: sprintIdentifier,
                        compliance_score: sprint.count > 0 ? sprint.compliance_score / sprint.count : 0,
                        quality_score: sprint.count > 0 ? sprint.quality_score / sprint.count : 0,
                        engagement_score: sprint.count > 0 ? sprint.engagement_score / sprint.count : 0,
                    };
                }
            });

            const chartLabels = formattedSprintData.map(s => s.sprint_number);

            setProcessedData({
                complianceData: {
                    labels: chartLabels,
                    datasets: [{ data: formattedSprintData.map(s => s.compliance_score) }],
                },
                qualityData: {
                    labels: chartLabels,
                    datasets: [{ data: formattedSprintData.map(s => s.quality_score) }],
                },
                engagementData: {
                    labels: chartLabels,
                    datasets: [{ data: formattedSprintData.map(s => s.engagement_score) }],
                },
                fullSprintData: formattedSprintData,
                sprintsWithMissingLogs,
            });
        };

        fetchAndProcessLogs();
    }, [selectedValue, userId, isTeamMember, activeButton]);

    return processedData;
}
