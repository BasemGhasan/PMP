import { useState, useEffect } from 'react';
import { useUsers } from '../ui/features/userManagement/context/useUsers';

/**
 * Custom hook to fetch and manage detailed user information including profile picture
 * @param {string} userId - The ID of the user to fetch details for
 * @returns {object} { user, loading, refreshUserDetails }
 */
export default function useUserDetails(userId) {
    const { getUserById } = useUsers();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUserDetails = async () => {
        if (!userId) {
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const detailedUser = await getUserById(userId);
            setUser(detailedUser);
        } catch (error) {
            console.error("Failed to fetch user details:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserDetails();
    }, [userId]);

    const refreshUserDetails = async () => {
        await fetchUserDetails();
    };

    return { user, loading, refreshUserDetails };
}
