import React, { useEffect, useState, createContext, useContext, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser as apiLogin } from '../../../../network/authService';
import { getUser, getProfilePicture } from '../../../../network/usersService';
import { CONSTANTS } from '../../../../utils/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children, resetNavigation }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            setLoading(true);
            try {
                const storedUser = await AsyncStorage.getItem('user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Failed to load user from storage", error);
            } finally {
                setLoading(false);
            }
        };

        checkUser();
    }, []);

    const login = async (email, password) => {
        const loggedInUser = await apiLogin(email, password);
        if (loggedInUser) {
            const profilePicture = await getProfilePicture(loggedInUser.id);
            const userWithProfilePicture = { ...loggedInUser, profilePicture };
            setUser(userWithProfilePicture);
            await AsyncStorage.setItem('user', JSON.stringify(userWithProfilePicture));
            resetNavigation(CONSTANTS.SCREEN_MAIN);
            return userWithProfilePicture;
        }
        return loggedInUser;
    };

    const logout = async () => {
        setUser(null);
        await AsyncStorage.removeItem('user');
        resetNavigation(CONSTANTS.SCREEN_ONBOARDING);
    };

    const refreshUser = async (userId) => {
        const refreshedUser = await getUser(userId);
        if (refreshedUser) {
            const profilePicture = await getProfilePicture(userId);
            const userWithProfilePicture = { ...refreshedUser, profilePicture };
            setUser(userWithProfilePicture);
            await AsyncStorage.setItem('user', JSON.stringify(userWithProfilePicture));
            return userWithProfilePicture;
        }
        return refreshedUser;
    };

    const value = useMemo(
        () => ({
            user,
            loading,
            login,
            logout,
            refreshUser,
        }),
        [user, loading]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};
