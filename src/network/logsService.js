import { doc, setDoc, collection, query, where, getDocs, deleteDoc, orderBy, limit as firestoreLimit } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { CONSTANTS } from "../utils/constants";
import { getUser } from "./usersService";

// Helper function to convert Firestore Timestamps and Date objects to serializable format
const serializeLog = (log) => {
    if (!log) return log;
    
    const serialized = { ...log };
    
    // Convert Firestore Timestamp to ISO string
    if (serialized.createdAt && typeof serialized.createdAt.toDate === 'function') {
        serialized.createdAt = serialized.createdAt.toDate().toISOString();
    }
    // Convert JavaScript Date object to ISO string
    else if (serialized.createdAt instanceof Date) {
        serialized.createdAt = serialized.createdAt.toISOString();
    }
    
    return serialized;
};

export const deleteLog = async (logId) => {
    const logRef = doc(db, "logs", logId);
    await deleteDoc(logRef);
};

export const createLog = async (logData) => {
    const logsCollection = collection(db, "logs");
    
    // Create structured document ID for better query performance
    const sprintNumber = logData.sprint.replace('Sprint ', '').padStart(2, '0');
    const timestamp = new Date().toISOString().split('T')[0].replace(/-/g, '');
    
    // Get the team member's teamId from the user document
    const teamMemberUser = await getUser(logData.teamMember);
    const teamMemberTeamId = teamMemberUser?.teamId || teamMemberUser?.team || 'unknownTeam';
    
    // Use the team member's teamId for both the document ID and the teamId field
    const teamPrefix = teamMemberTeamId;
    logData.teamId = teamMemberTeamId;
    
    // Ensure createdAt is always a serializable ISO string
    if (!logData.createdAt) {
        logData.createdAt = new Date().toISOString();
    } else if (logData.createdAt instanceof Date) {
        logData.createdAt = logData.createdAt.toISOString();
    }
    
    const structuredId = `${teamPrefix}_sprint${sprintNumber}_${logData.teamMember}_${timestamp}`;
    
    const newLogRef = doc(logsCollection, structuredId);
    await setDoc(newLogRef, logData);
    
    // Return serialized log data
    return serializeLog({ id: newLogRef.id, ...logData });
};

export const updateLog = async (logData, logId, currentUser) => {
    const logsCollection = collection(db, "logs");
    const oldLogRef = doc(db, "logs", logId);
    
    // Update submission metadata
    const updatedLogData = {
        ...logData,
        submittedBy: currentUser?.id || '',
        submitterRole: currentUser?.role || '',
        createdAt: new Date().toISOString(), // Update to current timestamp as ISO string
    };
    
    // Get the team member's teamId from the user document
    const teamMemberUser = await getUser(logData.teamMember);
    const teamMemberTeamId = teamMemberUser?.teamId || teamMemberUser?.team || 'unknownTeam';
    updatedLogData.teamId = teamMemberTeamId;
    
    // Generate new document ID based on current data
    const sprintNumber = logData.sprint.replace('Sprint ', '').padStart(2, '0');
    const timestamp = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const newStructuredId = `${teamMemberTeamId}_sprint${sprintNumber}_${logData.teamMember}_${timestamp}`;
    
    // If the document ID needs to change, delete old and create new
    if (logId !== newStructuredId) {
        // Delete the old document
        await deleteDoc(oldLogRef);
        
        // Create new document with updated ID
        const newLogRef = doc(logsCollection, newStructuredId);
        await setDoc(newLogRef, updatedLogData);
        
        return serializeLog({ id: newLogRef.id, ...updatedLogData });
    } else {
        // Same ID, just update the existing document
        await setDoc(oldLogRef, updatedLogData, { merge: true });
        return serializeLog({ id: logId, ...updatedLogData });
    }
};

export const getLogsInSprint = async (sprint) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where("sprint", "==", sprint));
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getLogsByUsers = async (userIds) => {
    if (!userIds || userIds.length === 0) {
        return [];
    }

    const logsCollection = collection(db, "logs");
    const allLogs = [];
    const userIdsChunks = [];

    for (let i = 0; i < userIds.length; i += 10) {
        userIdsChunks.push(userIds.slice(i, i + 10));
    }

    for (const chunk of userIdsChunks) {
        const q = query(logsCollection, where(CONSTANTS.FIELD_TEAM_MEMBER, "in", chunk));
        const querySnapshot = await getDocs(q);
        const logsList = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
        allLogs.push(...logsList);
    }

    return allLogs;
};

export const getLogsByUser = async (userId) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where(CONSTANTS.FIELD_TEAM_MEMBER, "==", userId));
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getAllLogs = async () => {
    const logsCollection = collection(db, "logs");
    const querySnapshot = await getDocs(logsCollection);
    const logsList = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getLogsByTeam = async (teamId) => {
    const logsCollection = collection(db, "logs");
    
    // Use field-based query with createdAt ordering for consistency
    const q = query(
        logsCollection,
        where("teamId", "==", teamId),
        orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getLogsByUserRole = async (user, offset = 0, limit = 2000) => {
    if (!user) {
        return [];
    }
    
    if (user?.role === CONSTANTS.ROLE_ADMIN) {
        // Admin sees all logs with smart limits
        return getAdminLogsWithOffset(offset, Math.min(limit, CONSTANTS.LOG_LIMIT_ADMIN));
    } else if (user?.role === CONSTANTS.ROLE_MANAGER) {
        // Manager sees team logs with smart limits
        const teamId = user?.teamId || user?.team;
        return getTeamLogsWithOffset(teamId, offset, Math.min(limit, CONSTANTS.LOG_LIMIT_MANAGER));
    } else {
        // Team member sees own logs with smart limits
        return getUserLogsWithOffset(user?.id, offset, Math.min(limit, CONSTANTS.LOG_LIMIT_TEAM_MEMBER));
    }
};

export const getSprintLogsByTeam = async (sprint, teamId) => {
    const logsCollection = collection(db, "logs");
    const q = query(
        logsCollection, 
        where("sprint", "==", sprint),
        where("teamId", "==", teamId)
    );
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return logsList;
};

// Optimize admin logs

export const getAdminLogs = async () => {
    const logsCollection = collection(db, "logs");
    // Admin users should see ALL logs from everyone
    const q = query(
        logsCollection,
        orderBy("createdAt", "desc"),
        firestoreLimit(CONSTANTS.LOG_LIMIT_ADMIN)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
};

export const getAdminLogsWithOffset = async (offset = 0, limit = CONSTANTS.LOG_LIMIT_ADMIN) => {
    const logsCollection = collection(db, "logs");
    
    try {
        // Order by creation date to show most recent first
        const q = query(
            logsCollection,
            orderBy("createdAt", "desc"),
            firestoreLimit(limit + offset)
        );
        const querySnapshot = await getDocs(q);
        const allLogs = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
        
        return allLogs.slice(offset, offset + limit);
    } catch (error) {
        console.error('Error in getAdminLogsWithOffset:', error);
        
        // Fallback: try without ordering
        const fallbackQuery = query(logsCollection, firestoreLimit(limit + offset));
        const fallbackSnapshot = await getDocs(fallbackQuery);
        const fallbackLogs = fallbackSnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
        
        return fallbackLogs.slice(offset, offset + limit);
    }
};

export const getTeamLogsWithOffset = async (teamId, offset = 0, limit = CONSTANTS.LOG_LIMIT_MANAGER) => {
    const logsCollection = collection(db, "logs");
    
    // Use field-based query with createdAt ordering for consistent chronological results
    const q = query(
        logsCollection,
        where("teamId", "==", teamId),
        orderBy("createdAt", "desc"),
        firestoreLimit(limit + offset)
    );
    const querySnapshot = await getDocs(q);
    const teamLogs = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return teamLogs.slice(offset, offset + limit);
};

export const getUserLogsWithOffset = async (userId, offset = 0, limit = CONSTANTS.LOG_LIMIT_TEAM_MEMBER) => {
    const logsCollection = collection(db, "logs");
    const q = query(
        logsCollection,
        where(CONSTANTS.FIELD_TEAM_MEMBER, "==", userId),
        orderBy("createdAt", "desc"),
        firestoreLimit(limit + offset)
    );
    const querySnapshot = await getDocs(q);
    const userLogs = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
    return userLogs.slice(offset, offset + limit);
};

// Chart-specific functions for optimized data fetching
export const getFilteredLogsForChart = async (userIdToFetch, activeButton, isTeamMember, teamMembers = null) => {
    const logsCollection = collection(db, "logs");
    let allLogs = [];

    if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
        // Team view: fetch logs for all team members
        if (!teamMembers) {
            throw new Error('Team members array is required for team view');
        }

        // Extract team member IDs from the members array (filtering happens in Firestore query)
        const teamMemberIds = teamMembers.map(m => m.id);
        const teamMemberRoleMap = {};
        teamMembers.forEach(member => {
            teamMemberRoleMap[member.id] = member.role;
        });

        if (teamMemberIds.length === 0) {
            return { logs: [], teamMembersCount: 0 };
        }

        // Split into batches of 10 (Firestore 'in' query limit)
        const batches = [];
        for (let i = 0; i < teamMemberIds.length; i += 10) {
            batches.push(teamMemberIds.slice(i, i + 10));
        }

        // Execute queries in parallel for better performance
        const promises = batches.map(batch => {
            const q = query(
                logsCollection,
                where(CONSTANTS.FIELD_TEAM_MEMBER, "in", batch)
            );
            return getDocs(q);
        });

        const snapshots = await Promise.all(promises);

        // Combine all results and filter by role in post-processing
        snapshots.forEach(snapshot => {
            const logsList = snapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));
            // Only include logs from team members (not managers)
            logsList.forEach(log => {
                if (teamMemberRoleMap[log.teamMember] === CONSTANTS.ROLE_TEAM_MEMBER) {
                    allLogs.push(log);
                }
            });
        });

        // Count only team members (exclude managers)
        const teamMembersCount = teamMembers.filter(m => m.role === CONSTANTS.ROLE_TEAM_MEMBER).length;

        return { logs: allLogs, teamMembersCount };

    } else {
        // Individual view: fetch logs for specific user
        const q = query(
            logsCollection,
            where(CONSTANTS.FIELD_TEAM_MEMBER, "==", userIdToFetch)
        );
        const querySnapshot = await getDocs(q);
        allLogs = querySnapshot.docs.map(doc => serializeLog({ id: doc.id, ...doc.data() }));

        return { logs: allLogs, teamMembersCount: 0 };
    }
};


