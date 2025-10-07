import React, { useEffect, useState, createContext, useContext, useMemo, useCallback } from 'react';
import { getUsers, getUser, getProfilePicture } from '../../../../network/usersService';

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

    const getUserById = useCallback(async (userId) => {
        try {
            const user = await getUser(userId);
            if (user) {
                const profilePicture = await getProfilePicture(userId);
                return { ...user, profilePicture };
            }
            return user;
        } catch (error) {
            console.error("Failed to get user by id", error);
            return null;
        }
    }, []);

    const value = useMemo(
        () => ({
            users,
            loading,
            refreshUsers,
            getUserById,
        }),
        [users, loading, getUserById]
    );

    return <UsersContext.Provider value={value}>{children}</UsersContext.Provider>;
};

export const useUsers = () => {
    return useContext(UsersContext);
};
