import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectLogs } from '../store/slices/logsSlice';

/**
 * Custom hook to aggregate logs into sprint summaries for the history view
 * @returns {object[]} Array of sprint data with sprint number, latest date, and log count
 */
export default function useSprintAggregation() {
    const logs = useSelector(selectLogs);

    const sprints = useMemo(() => {
        const sprintsMap = new Map();

        logs.forEach(log => {
            const { sprint, createdAt } = log;
            // Ensure createdAt is a Date object before calling toDate
            const date = createdAt && typeof createdAt.toDate === 'function' ? createdAt.toDate() : new Date(createdAt);

            if (sprintsMap.has(sprint)) {
                const existing = sprintsMap.get(sprint);
                if (date > existing.latestDate) {
                    sprintsMap.set(sprint, { ...existing, latestDate: date });
                }
            } else {
                sprintsMap.set(sprint, {
                    sprintNumber: sprint,
                    latestDate: date,
                    logCount: 1,
                });
            }
        });

        // Sort sprints in descending order by sprint number
        const sprintsData = Array.from(sprintsMap.values()).sort((a, b) => b.sprintNumber - a.sprintNumber);
        return sprintsData;
    }, [logs]);

    return sprints;
}
