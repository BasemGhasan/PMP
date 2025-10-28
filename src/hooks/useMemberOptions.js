import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '../store/slices/authSlice';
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
  const user = useSelector(selectUser);
  const [memberOptions, setMemberOptions] = useState([]);
  const cacheRef = useRef({
    timestamp: null,
    key: null,
    data: []
  });
  
  // Cache duration: 10 minutes
  const CACHE_DURATION = 10 * 60 * 1000;

  useEffect(() => {
    const fetchUsers = async () => {
      if (!user) {
        setMemberOptions([]);
        return;
      }

      // Create cache key based on user role, team, and includeSelf
      const cacheKey = `${user?.role}_${user?.team}_${user?.id}_${includeSelf}`;
      const now = Date.now();
      
      // Check if we can use cached data
      const cacheValid = cacheRef.current.timestamp && 
                         cacheRef.current.key === cacheKey && 
                         (now - cacheRef.current.timestamp) < CACHE_DURATION;

      if (cacheValid && cacheRef.current.data.length > 0) {
        // Use cached data if still valid
        if (JSON.stringify(memberOptions) !== JSON.stringify(cacheRef.current.data)) {
          setMemberOptions(cacheRef.current.data);
        }
        return;
      }

      try {
        let users = [];
        if (user?.role === 'admin') {
          // Admins can see all team members
          users = await getUsersByRole('team member');
        } else if (user?.role === 'manager') {
          // Managers can see their team members
          const teamMembers = await getUsersInTeam(user?.team);
          if (includeSelf) {
            users = teamMembers;
          } else {
            users = teamMembers.filter(member => member?.id !== user?.id);
          }
        }
        
        const options = users.map(u => ({ label: u.fullName, value: u.id }));
        
        // Update cache
        cacheRef.current = {
          timestamp: now,
          key: cacheKey,
          data: options
        };
        
        setMemberOptions(options);
      } catch (error) {
        console.error(CONSTANTS.FETCH_MEMBER_OPTIONS_ERROR, error);
        setMemberOptions([]); // Reset on error
      }
    };

    fetchUsers();
  }, [user?.role, user?.team, user?.id, includeSelf]); // Only depend on user properties and includeSelf

  return memberOptions;
}
