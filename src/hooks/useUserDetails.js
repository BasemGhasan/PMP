import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { getUserById as getUserByIdAction } from '../store/slices/usersSlice';

/**
 * Custom hook to fetch and manage detailed user information including profile picture
 * @param {string} userId - The ID of the user to fetch details for
 * @returns {object} { user, loading, refreshUserDetails }
 */
export default function useUserDetails(userId) {
    const dispatch = useDispatch();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUserDetails = useCallback(async () => {
        if (!userId) {
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const detailedUser = await dispatch(getUserByIdAction(userId)).unwrap();
            setUser(detailedUser);
        } catch (error) {
            console.error("Failed to fetch user details:", error);
        } finally {
            setLoading(false);
        }
    }, [userId, dispatch]);

    useEffect(() => {
        fetchUserDetails();
    }, [fetchUserDetails]);

    const refreshUserDetails = useCallback(async () => {
        await fetchUserDetails();
    }, [fetchUserDetails]);

    return { user, loading, refreshUserDetails };
}