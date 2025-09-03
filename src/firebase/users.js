import { createUserWithEmailAndPassword, updatePassword, updateEmail } from "firebase/auth";
import { doc, setDoc, collection, getDocs, updateDoc } from "firebase/firestore";
import { auth, db } from "../../firebaseConfig";

export const getUsers = async () => {
    const usersCollection = collection(db, "users");
    const usersSnapshot = await getDocs(usersCollection);
    const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return usersList;
};

export const createUser = async (userData) => {
    const { email, password, fullName, role, team } = userData;

    // Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Store user data in Firestore
    const dataToSave = {
        fullName,
        email,
        role,
    };

    if (role !== 'admin') {
        dataToSave.team = team;
    }

    await setDoc(doc(db, "users", user.uid), dataToSave);

    return user;
};

export const updateUser = async (userId, data) => {
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, data);
};
