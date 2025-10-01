import React, { useEffect, useState, createContext, useContext, useMemo } from 'react';
import { getUsers } from '../../../../network/usersService';

const UsersContext = createContext(null);

export const UsersProvider = ({ children }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const usersList = await getUsers();
            setUsers(usersList);
        } catch (error) {
            console.error("Failed to load users", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const refreshUsers = async () => {
        await fetchUsers();
    };

    const value = useMemo(
        () => ({
            users,
            loading,
            refreshUsers,
        }),
        [users, loading]
    );

    return <UsersContext.Provider value={value}>{children}</UsersContext.Provider>;
};

export const useUsers = () => {
    return useContext(UsersContext);
};
