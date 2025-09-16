import { doc, setDoc, collection, getDocs, updateDoc, deleteDoc, getDoc, query, where } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import bcrypt from 'bcryptjs';

export const getUser = async (userId) => {
    const userDocRef = doc(db, "users", userId);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
        return { id: userDoc.id, ...userDoc.data() };
    } else {
        return null;
    }
};

export const getUsers = async () => {
    const usersCollection = collection(db, "users");
    const usersSnapshot = await getDocs(usersCollection);
    const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return usersList;
};

export const deleteProfilePicture = async (userId) => {
    const profilePictureRef = doc(db, "profilePictures", userId);
    await deleteDoc(profilePictureRef);
};

export const uploadProfilePicture = async (userId, base64Image) => {
    const profilePictureRef = doc(db, "profilePictures", userId);
    await setDoc(profilePictureRef, { image: base64Image });
};

export const getProfilePicture = async (userId) => {
    const profilePictureRef = doc(db, "profilePictures", userId);
    const profilePictureDoc = await getDoc(profilePictureRef);
    if (profilePictureDoc.exists()) {
        return profilePictureDoc.data().image;
    } else {
        return null;
    }
};

export const createUser = async (userData) => {
    const { email, password, fullName, role, team } = userData;

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Store user data in Firestore
    const dataToSave = {
        fullName,
        email,
        role,
        password: hashedPassword,
    };

    if (role !== 'admin') {
        dataToSave.team = team;
    }

    const usersCollection = collection(db, "users");
    const newUserRef = doc(usersCollection);
    await setDoc(newUserRef, dataToSave);

    const { password: userPassword, ...userWithoutPassword } = dataToSave;

    return { id: newUserRef.id, ...userWithoutPassword };
};

export const updateUser = async (userId, data) => {
    const updateData = { ...data };

    // If a new password is provided, hash it.
    if (updateData.password && updateData.password.length > 0) {
        const salt = await bcrypt.genSalt(10);
        updateData.password = await bcrypt.hash(updateData.password, salt);
    } else {
        // Otherwise, remove the password field from the update data to avoid overwriting it.
        delete updateData.password;
    }

    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, updateData);
};

export const deleteUser = async (userId) => {
    const userDocRef = doc(db, "users", userId);
    await deleteDoc(userDocRef);
};

export const isEmailInUse = async (email, userId = null) => {
    const usersCollection = collection(db, "users");
    const q = query(usersCollection, where("email", "==", email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        return false;
    }

    if (userId) {
        for (const userDoc of querySnapshot.docs) {
            if (userDoc.id !== userId) {
                return true;
            }
        }
        return false;
    }

    return true;
};

export const getUsersByRole = async (role) => {
    const usersCollection = collection(db, "users");
    const q = query(usersCollection, where("role", "==", role));
    const usersSnapshot = await getDocs(q);
    const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return usersList;
};

export const getUsersInTeam = async (team) => {
    const usersCollection = collection(db, "users");
    const q = query(usersCollection, where("team", "==", team));
    const usersSnapshot = await getDocs(q);
    const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return usersList;
};
