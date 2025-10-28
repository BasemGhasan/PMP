import { collection, getDocs, query, where, doc, getDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import bcrypt from 'bcryptjs';

export const loginUser = async (email, password) => {
    const usersCollection = collection(db, "users");
    const q = query(usersCollection, where("email", "==", email.toLowerCase()));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        throw new Error("User not found");
    }

    const userDoc = querySnapshot.docs[0];
    const userData = userDoc.data();

    const isPasswordValid = bcrypt.compareSync(password, userData.password);

    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }

    // Do not return the password hash
    const { password: userPassword, ...userWithoutPassword } = userData;

    return { id: userDoc.id, ...userWithoutPassword };
};

export const reauthenticate = async (userId, password) => {
    const userDocRef = doc(db, "users", userId);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
        throw new Error("User not found");
    }

    const userData = userDoc.data();

    const isPasswordValid = bcrypt.compareSync(password, userData.password);

    return isPasswordValid;
};
