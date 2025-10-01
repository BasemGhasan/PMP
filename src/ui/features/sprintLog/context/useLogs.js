import React, { useState, useEffect, createContext, useContext } from 'react';
import { useAuth } from '../../authentication/context/useAuth';
import { getAllLogs, createLog as apiCreateLog, updateLog as apiUpdateLog, deleteLog as apiDeleteLog } from '../../../../network/logsService';
import { getUsersInTeam } from '../../../../network/usersService';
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
                let userLogs = await getAllLogs();

                if (user.role === CONSTANTS.ROLE_MANAGER) {
                    const teamMembers = await getUsersInTeam(user.team);
                    const teamMemberIds = teamMembers.map(member => member.id);
                    userLogs = userLogs.filter(log => teamMemberIds.includes(log.teamMember));
                } else if (user.role === CONSTANTS.ROLE_TEAM_MEMBER) {
                    userLogs = userLogs.filter(log => log.teamMember === user.id);
                }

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