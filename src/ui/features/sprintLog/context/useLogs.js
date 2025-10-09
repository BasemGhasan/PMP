import React, { useState, useEffect, createContext, useContext, useCallback, useMemo } from 'react';
import { useAuth } from '../../authentication/context/useAuth';
import { getLogsByUserRole, createLog as apiCreateLog, updateLog as apiUpdateLog, deleteLog as apiDeleteLog } from '../../../../network/logsService';
import { getUsersBatch } from '../../../../network/usersService';
import { CONSTANTS } from '../../../../utils/constants';

const LogsContext = createContext();

export const LogsProvider = ({ children }) => {
    const { user } = useAuth();
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState(null);
    const [cacheTimestamp, setCacheTimestamp] = useState(null);
    const [lastFetchUserId, setLastFetchUserId] = useState(null);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    
    // Cache duration: 5 minutes
    const CACHE_DURATION = 5 * 60 * 1000;
    
    // Smart limits based on user role
    const getLimit = (userRole) => {
        if (userRole === CONSTANTS.ROLE_ADMIN) return CONSTANTS.LOG_LIMIT_ADMIN;
        if (userRole === CONSTANTS.ROLE_MANAGER) return CONSTANTS.LOG_LIMIT_MANAGER;
        return CONSTANTS.LOG_LIMIT_TEAM_MEMBER; // Team member
    };

    useEffect(() => {
        const fetchLogs = async () => {
            if (!user) {
                setLoading(false);
                return;
            }

            // Check if we can use cached data
            const now = Date.now();
            const cacheValid = cacheTimestamp && 
                               lastFetchUserId === user.id && 
                               (now - cacheTimestamp) < CACHE_DURATION;

            if (cacheValid && logs.length > 0) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setOffset(0);
                setHasMore(true);
                
                // Load first batch with smart limits
                const limit = getLimit(user.role);
                const userLogs = await getLogsByUserRole(user, 0, limit);
                
                setLogs(userLogs);
                setOffset(limit);
                setHasMore(userLogs.length === limit);
                setCacheTimestamp(now);
                setLastFetchUserId(user.id);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchLogs();
    }, [user]);

    const loadMoreLogs = async () => {
        if (!user || loadingMore || !hasMore) return;

        try {
            setLoadingMore(true);
            
            const limit = getLimit(user.role);
            const newLogs = await getLogsByUserRole(user, offset, limit);
            
            if (newLogs.length > 0) {
                setLogs(prevLogs => [...prevLogs, ...newLogs]);
                setOffset(prevOffset => prevOffset + limit);
                setHasMore(newLogs.length === limit);
            } else {
                setHasMore(false);
            }
        } catch (err) {
            setError(err);
        } finally {
            setLoadingMore(false);
        }
    };

    const addLog = async (logData) => {
        const newLog = await apiCreateLog(logData);
        setLogs(prevLogs => [newLog, ...prevLogs]); // Add to beginning for latest first
        // Invalidate cache when new log is added
        setCacheTimestamp(null);
        return newLog;
    };

    const updateLog = async (logData, logId) => {
        const updatedLog = await apiUpdateLog(logData, logId, user);
        
        // If document ID changed, remove old and add new
        if (updatedLog.id !== logId) {
            setLogs(prevLogs => {
                // Remove old log and add updated one at the beginning (most recent)
                const filtered = prevLogs.filter(log => log.id !== logId);
                return [updatedLog, ...filtered];
            });
        } else {
            // Same ID, just update the log
            setLogs(prevLogs =>
                prevLogs.map(log => (log.id === logId ? updatedLog : log))
            );
        }
        
        // Invalidate cache when log is updated
        setCacheTimestamp(null);
        return updatedLog;
    };

    const deleteLog = async (logId) => {
        await apiDeleteLog(logId);
        setLogs(prevLogs => prevLogs.filter(log => log.id !== logId));
        // Invalidate cache when log is deleted
        setCacheTimestamp(null);
    };

    const refreshLogs = async () => {
        setCacheTimestamp(null); // Force refresh
        setOffset(0);
        setHasMore(true);
        if (user) {
            setLoading(true);
            try {
                const limit = getLimit(user.role);
                const userLogs = await getLogsByUserRole(user, 0, limit);
                setLogs(userLogs);
                setOffset(limit);
                setHasMore(userLogs.length === limit);
                setCacheTimestamp(Date.now());
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        }
    };

    // Helper function to get logs by sprint number
    const getLogsBySprint = useCallback((sprintNumber) => {
        return logs.filter(log => log.sprint === sprintNumber);
    }, [logs]);

    // Helper function to get team member options from sprint logs
    const getTeamMemberOptionsFromSprint = useCallback(async (sprintNumber) => {
        const sprintLogs = getLogsBySprint(sprintNumber);
        const userIds = [...new Set(sprintLogs.map(log => log.teamMember))];
        
        if (userIds.length === 0) return [];
        
        try {
            const users = await getUsersBatch(userIds);
            return users.filter(Boolean).map(user => ({
                label: user.fullName,
                value: user.id,
            }));
        } catch (error) {
            console.error("Failed to get team member options:", error);
            return [];
        }
    }, [getLogsBySprint]);

    // Helper function to filter available member options (not yet submitted for a sprint)
    const getAvailableMemberOptions = useCallback((sprintNumber, allMemberOptions) => {
        if (!sprintNumber || !allMemberOptions || allMemberOptions.length === 0) {
            return allMemberOptions || [];
        }
        
        const sprintLogs = getLogsBySprint(sprintNumber);
        const submittedUserIds = sprintLogs.map(log => log[CONSTANTS.FIELD_TEAM_MEMBER]);
        return allMemberOptions.filter(option => !submittedUserIds.includes(option.value));
    }, [getLogsBySprint]);

    // Helper function to filter available sprint options (not yet submitted by a user)
    const getAvailableSprintOptions = useCallback((userId) => {
        if (!userId) {
            return CONSTANTS.SPRINT_OPTIONS;
        }
        
        const userLogs = logs.filter(log => log[CONSTANTS.FIELD_TEAM_MEMBER] === userId);
        const submittedSprints = userLogs.map(log => log.sprint);
        return CONSTANTS.SPRINT_OPTIONS.filter(sprint => !submittedSprints.includes(sprint.value));
    }, [logs]);

    const contextValue = useMemo(
        () => ({
            logs,
            loading,
            loadingMore,
            error,
            hasMore,
            addLog,
            updateLog,
            deleteLog,
            refreshLogs,
            loadMoreLogs,
            getLogsBySprint,
            getTeamMemberOptionsFromSprint,
            getAvailableMemberOptions,
            getAvailableSprintOptions,
        }),
        [
            logs,
            loading,
            loadingMore,
            error,
            hasMore,
            getLogsBySprint,
            getTeamMemberOptionsFromSprint,
            getAvailableMemberOptions,
            getAvailableSprintOptions,
        ]
    );

    return (
        <LogsContext.Provider value={contextValue}>
            {children}
        </LogsContext.Provider>
    );
};

export const useLogs = () => {
    return useContext(LogsContext);
};