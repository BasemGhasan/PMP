import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../ui/features/authentication/context/useAuth';
import { getUsersByRole, getUsersInTeam } from '../network/usersService';
import { CONSTANTS } from '../utils/constants';

/**
 * Custom hook to fetch and format a list of team members for dropdowns.
 * It automatically determines which users to fetch based on the current user's role.
 *
 * @param {object} options - Configuration options.
 * @param {boolean} [options.includeSelf=true] - Whether to include the current user in the list (for managers).
 * @returns {object[]} An array of member options formatted for a dropdown ({ label, value }).
 */
export default function useMemberOptions({ includeSelf = true } = {}) {
  const { user } = useAuth();
  const [memberOptions, setMemberOptions] = useState([]);
  const [cacheTimestamp, setCacheTimestamp] = useState(null);
  const [lastFetchKey, setLastFetchKey] = useState(null);
  
  // Cache duration: 10 minutes
  const CACHE_DURATION = 10 * 60 * 1000;

  const fetchUsers = useCallback(async () => {
    if (!user) {
      setMemberOptions([]);
      return;
    }

    // Create cache key based on user role, team, and includeSelf
    const cacheKey = `${user.role}_${user.team}_${user.id}_${includeSelf}`;
    const now = Date.now();
    
    // Check if we can use cached data
    const cacheValid = cacheTimestamp && 
                       lastFetchKey === cacheKey && 
                       (now - cacheTimestamp) < CACHE_DURATION;

    if (cacheValid && memberOptions.length > 0) {
      return;
    }

    try {
      let users = [];
      if (user.role === 'admin') {
        // Admins can see all team members
        users = await getUsersByRole('team member');
      } else if (user.role === 'manager') {
        // Managers can see their team members
        const teamMembers = await getUsersInTeam(user.team);
        if (includeSelf) {
          users = teamMembers;
        } else {
          users = teamMembers.filter(member => member.id !== user.id);
        }
      }
      
      const options = users.map(u => ({ label: u.fullName, value: u.id }));
      setMemberOptions(options);
      setCacheTimestamp(now);
      setLastFetchKey(cacheKey);
    } catch (error) {
      console.error(CONSTANTS.FETCH_MEMBER_OPTIONS_ERROR, error);
      setMemberOptions([]); // Reset on error
    }
  }, [user?.role, user?.team, user?.id, includeSelf, cacheTimestamp, lastFetchKey, memberOptions.length]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return memberOptions;
}
