import { doc, setDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { STRINGS } from "../text/strings";

export const createLog = async (logData) => {
    const logsCollection = collection(db, "logs");
    const newLogRef = doc(logsCollection);
    await setDoc(newLogRef, logData);
    return { id: newLogRef.id, ...logData };
};

export const getLogsInSprint = async (sprint) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where("sprint", "==", sprint));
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
