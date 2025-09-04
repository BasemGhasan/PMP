import { doc, setDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { STRINGS } from "../text/strings";

export const createLog = async (logData) => {
    const logsCollection = collection(db, "logs");
    const newLogRef = doc(logsCollection);
    await setDoc(newLogRef, logData);
    return { id: newLogRef.id, ...logData };
};

export const getLogForUserInSprint = async (sprint, userId) => {
    const logsCollection = collection(db, "logs");
    const q = query(logsCollection, where("sprint", "==", sprint), where(STRINGS.FIELD_TEAM_MEMBER, "==", userId));
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
};
