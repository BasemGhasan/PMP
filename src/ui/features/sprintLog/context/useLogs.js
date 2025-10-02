import React, { useState, useEffect, createContext, useContext } from 'react';
import { useAuth } from '../../authentication/context/useAuth';
import { getLogsByUserRole, createLog as apiCreateLog, updateLog as apiUpdateLog, deleteLog as apiDeleteLog } from '../../../../network/logsService';
import { CONSTANTS } from '../../../../utils/constants';

const LogsContext = createContext();

export const LogsProvider = ({ children }) => {
    const { user } = useAuth();
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLogs = async () => {
            if (!user) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                
                // Use optimized query based on user role
                const userLogs = await getLogsByUserRole(user);
                
                setLogs(userLogs);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchLogs();
    }, [user]);

    const addLog = async (logData) => {
        const newLog = await apiCreateLog(logData);
        setLogs(prevLogs => [...prevLogs, newLog]);
        return newLog;
    };

    const updateLog = async (logData, logId) => {
        await apiUpdateLog(logData, logId);
        setLogs(prevLogs =>
            prevLogs.map(log => (log.id === logId ? { ...log, ...logData } : log))
        );
    };

    const deleteLog = async (logId) => {
        await apiDeleteLog(logId);
        setLogs(prevLogs => prevLogs.filter(log => log.id !== logId));
    };

    return (
        <LogsContext.Provider
            value={{
                logs,
                loading,
                error,
                addLog,
                updateLog,
                deleteLog,
            }}
        >
            {children}
        </LogsContext.Provider>
    );
};

export const useLogs = () => {
    return useContext(LogsContext);
};