import React, { useState, useEffect, createContext, useContext } from 'react';
import { useAuth } from '../../authentication/context/useAuth';
import { getLogsByUserRole, createLog as apiCreateLog, updateLog as apiUpdateLog, deleteLog as apiDeleteLog } from '../../../../network/logsService';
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
        if (userRole === CONSTANTS.ROLE_ADMIN) return 2000;
        if (userRole === CONSTANTS.ROLE_MANAGER) return 1000;
        return 500; // Team member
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
        await apiUpdateLog(logData, logId);
        setLogs(prevLogs =>
            prevLogs.map(log => (log.id === logId ? { ...log, ...logData } : log))
        );
        // Invalidate cache when log is updated
        setCacheTimestamp(null);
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

    return (
        <LogsContext.Provider
            value={{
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
            }}
        >
            {children}
        </LogsContext.Provider>
    );
};

export const useLogs = () => {
    return useContext(LogsContext);
};