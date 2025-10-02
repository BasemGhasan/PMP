import { doc, setDoc, collection, query, where, getDocs, deleteDoc, orderBy, limit as firestoreLimit, documentId } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { CONSTANTS } from "../utils/constants";

export const deleteLog = async (logId) => {
    const logRef = doc(db, "logs", logId);
    await deleteDoc(logRef);
};

export const createLog = async (logData) => {
    const logsCollection = collection(db, "logs");
    
    // Create structured document ID for better query performance
    const sprintNumber = logData.sprint.replace('Sprint ', '').padStart(2, '0');
    const timestamp = new Date().toISOString().split('T')[0].replace(/-/g, '');
    
    // Determine team prefix: use 'admin' for admin users, actual team for others
    let teamPrefix;
    if (logData.submitterRole === CONSTANTS.ROLE_ADMIN) {
        teamPrefix = 'admin';
        // Ensure teamId is set to 'admin' for admin logs
        logData.teamId = 'admin';
    } else {
        teamPrefix = logData.teamId || logData.team || 'unknownTeam';
        // Ensure teamId field exists for compatibility
        if (!logData.teamId && logData.team) {
            logData.teamId = logData.team;
        }
    }
    
    // Add createdAt timestamp if not present
    if (!logData.createdAt) {
        logData.createdAt = new Date();
    }
    
    const structuredId = `${teamPrefix}_sprint${sprintNumber}_${logData.teamMember}_${timestamp}`;
    
    const newLogRef = doc(logsCollection, structuredId);
    await setDoc(newLogRef, logData);
    return { id: newLogRef.id, ...logData };
};

export const updateLog = async (logData, logId) => {
    const logRef = doc(db, "logs", logId);
    await setDoc(logRef, logData, { merge: true});
}

export const getLogsInSprint = async (sprint) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where("sprint", "==", sprint));
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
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
        const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        allLogs.push(...logsList);
    }

    return allLogs;
};

export const getLogsByUser = async (userId) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where(CONSTANTS.FIELD_TEAM_MEMBER, "==", userId));
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getAllLogs = async () => {
    const logsCollection = collection(db, "logs");
    const querySnapshot = await getDocs(logsCollection);
    const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getLogsByTeam = async (teamId) => {
    const logsCollection = collection(db, "logs");
    
    // Try structured ID range query first (more efficient)
    try {
        const q = query(
            logsCollection,
            where(documentId(), ">=", `${teamId}_`),
            where(documentId(), "<", `${teamId}_z`),
            orderBy(documentId(), "desc")
        );
        const querySnapshot = await getDocs(q);
        const structuredLogs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        // If we got results from structured query, return them
        if (structuredLogs.length > 0) {
            return structuredLogs;
        }
    } catch (error) {
        console.log("Structured query failed, falling back to field query");
    }
    
    // Fallback to traditional field-based query for compatibility
    const q = query(logsCollection, where("teamId", "==", teamId));
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getLogsByUserRole = async (user, offset = 0, limit = 2000) => {
    if (user.role === CONSTANTS.ROLE_ADMIN) {
        // Admin sees all logs with smart limits
        return getAdminLogsWithOffset(offset, Math.min(limit, 2000));
    } else if (user.role === CONSTANTS.ROLE_MANAGER) {
        // Manager sees team logs with smart limits
        const teamId = user.teamId || user.team;
        return getTeamLogsWithOffset(teamId, offset, Math.min(limit, 1000));
    } else {
        // Team member sees own logs with smart limits
        return getUserLogsWithOffset(user.id, offset, Math.min(limit, 500));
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
    const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return logsList;
};

// Optimize admin logs

export const getAdminLogs = async () => {
    const logsCollection = collection(db, "logs");
    // Admin users should see ALL logs from everyone
    const q = query(
        logsCollection,
        orderBy("createdAt", "desc"),
        firestoreLimit(1000)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getAdminLogsWithOffset = async (offset = 0, limit = 2000) => {
    const logsCollection = collection(db, "logs");
    
    try {
        // Order by creation date to show most recent first
        const q = query(
            logsCollection,
            orderBy("createdAt", "desc"),
            firestoreLimit(limit + offset)
        );
        const querySnapshot = await getDocs(q);
        const allLogs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        return allLogs.slice(offset, offset + limit);
    } catch (error) {
        console.error('Error in getAdminLogsWithOffset:', error);
        
        // Fallback: try without ordering
        const fallbackQuery = query(logsCollection, firestoreLimit(limit + offset));
        const fallbackSnapshot = await getDocs(fallbackQuery);
        const fallbackLogs = fallbackSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        return fallbackLogs.slice(offset, offset + limit);
    }
};

export const getTeamLogsWithOffset = async (teamId, offset = 0, limit = 1000) => {
    const logsCollection = collection(db, "logs");
    
    // Try structured ID range query first (most efficient)
    try {
        const q = query(
            logsCollection,
            where(documentId(), ">=", `${teamId}_`),
            where(documentId(), "<", `${teamId}_z`),
            orderBy(documentId(), "desc"),
            firestoreLimit(limit + offset)
        );
        const querySnapshot = await getDocs(q);
        const structuredLogs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        if (structuredLogs.length > 0) {
            return structuredLogs.slice(offset, offset + limit);
        }
    } catch (error) {
        console.log("Structured team query failed, falling back to field query");
    }
    
    // Fallback to traditional field-based query
    const q = query(
        logsCollection,
        where("teamId", "==", teamId),
        orderBy("createdAt", "desc"),
        firestoreLimit(limit + offset)
    );
    const querySnapshot = await getDocs(q);
    const teamLogs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return teamLogs.slice(offset, offset + limit);
};

export const getUserLogsWithOffset = async (userId, offset = 0, limit = 500) => {
    const logsCollection = collection(db, "logs");
    const q = query(
        logsCollection,
        where(CONSTANTS.FIELD_TEAM_MEMBER, "==", userId),
        orderBy("createdAt", "desc"),
        firestoreLimit(limit + offset)
    );
    const querySnapshot = await getDocs(q);
    const userLogs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return userLogs.slice(offset, offset + limit);
};


