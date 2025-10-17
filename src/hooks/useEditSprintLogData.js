import { useState, useEffect, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../store/slices/authSlice';
import {
    selectLogs,
    getTeamMemberOptionsFromSprint as getTeamMemberOptionsAction
} from '../store/slices/logsSlice';
import { CONSTANTS } from '../utils/constants';

/**
 * Custom hook to manage sprint log data and form state for the edit logs screen
 * @param {string} sprintNumber - The sprint number to fetch data for
 * @returns {object} Object containing sprintLogs, teamMemberOptions, isTeamMember, and helper functions
 */
export default function useEditSprintLogData(sprintNumber) {
    const dispatch = useDispatch();
    const user = useSelector(selectUser);
    const logs = useSelector(selectLogs);

    const [teamMemberOptions, setTeamMemberOptions] = useState([]);
    const isTeamMember = user?.role === CONSTANTS.ROLE_TEAM_MEMBER;

    // Memoize sprint logs to avoid recalculation on every render
    const sprintLogs = useMemo(() => {
        return logs.filter(log => log.sprint === sprintNumber);
    }, [logs, sprintNumber]);

    // Fetch team member options
    useEffect(() => {
        const fetchTeamMemberOptions = async () => {
            if (isTeamMember) {
                setTeamMemberOptions([{ label: user?.fullName || 'Me', value: user?.id || '' }]);
            } else {
                const options = await dispatch(getTeamMemberOptionsAction(sprintNumber)).unwrap();
                setTeamMemberOptions(options);
            }
        };

        fetchTeamMemberOptions();
    }, [sprintNumber, isTeamMember, user, dispatch]);

    // Helper function to get log by team member
    const getLogByTeamMember = useCallback((teamMemberId) => {
        return sprintLogs.find(log => log.teamMember === teamMemberId);
    }, [sprintLogs]);

    // Get initial log (for team members viewing their own log)
    const initialLog = useMemo(() => {
        if (isTeamMember && user?.id) {
            return sprintLogs.find(log => log.teamMember === user.id);
        }
        return null;
    }, [isTeamMember, user, sprintLogs]);

    return {
        sprintLogs,
        teamMemberOptions,
        isTeamMember,
        getLogByTeamMember,
        initialLog
    };
}