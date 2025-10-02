import { doc, setDoc, collection, query, where, getDocs, deleteDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { CONSTANTS } from "../utils/constants";

export const deleteLog = async (logId) => {
    const logRef = doc(db, "logs", logId);
    await deleteDoc(logRef);
};

export const createLog = async (logData) => {
    const logsCollection = collection(db, "logs");
    const newLogRef = doc(logsCollection);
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

// =====================================
// OPTIMIZED QUERIES FOR NEW STRUCTURE
// =====================================

export const getLogsByTeam = async (teamId) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where("teamId", "==", teamId));
    const querySnapshot = await getDocs(q);
    const logsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return logsList;
};

export const getLogsByUserRole = async (user) => {
    if (user.role === CONSTANTS.ROLE_ADMIN) {
        // Admin sees all logs (keep current behavior)
        return getAllLogs();
    } else if (user.role === CONSTANTS.ROLE_MANAGER) {
        // Manager sees team logs - use teamId if available, fallback to current method
        try {
            return await getLogsByTeam(user.team);
        } catch (error) {
            console.log("Falling back to old method for manager logs");
            return getAllLogs();
        }
    } else {
        // Team member sees own logs
        return getLogsByUser(user.id);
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
