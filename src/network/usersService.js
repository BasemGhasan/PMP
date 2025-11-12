import { doc, setDoc, collection, getDocs, updateDoc, deleteDoc, getDoc, query, where, documentId } from "firebase/firestore";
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
    // Update user document to remove profilePicture field
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
        profilePicture: null
    });
};

export const uploadProfilePicture = async (userId, base64Image) => {
    // Store profilePicture directly in user document
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
        profilePicture: base64Image
    });
};

export const getProfilePicture = async (userId) => {
    // Get profilePicture from user document
    const userDocRef = doc(db, "users", userId);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
        return userDoc.data().profilePicture || null;
    } else {
        return null;
    }
};

export const createUser = async (userData) => {
    const { email, password, fullName, role, team, userId } = userData;

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Store user data in Firestore
    const dataToSave = {
        fullName,
        email: email.toLowerCase(),
        role,
        password: hashedPassword,
        userId,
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

export const updateUser = async (userId, data, isNewPassword = false) => {
    const updateData = { ...data };

    if (updateData.password) {
        // If a new password is provided and needs hashing
        if (isNewPassword) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(updateData.password, salt);
        }
        // If isNewPassword is false, we assume the password is pre-hashed and use it as is.
    } else {
        // If no password is in the data, ensure it's not part of the update.
        delete updateData.password;
    }

    if (data.passwordReset === null) {
        updateData.passwordReset = null;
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
    const q = query(usersCollection, where("email", "==", email.toLowerCase()));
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

export const getUserByEmail = async (email) => {
    const usersCollection = collection(db, "users");
    const q = query(usersCollection, where("email", "==", email.toLowerCase()));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        return null;
    }

    const userDoc = querySnapshot.docs[0];
    return { id: userDoc.id, ...userDoc.data() };
}

export const setUserPasswordResetCode = async (userId, code) => {
    const userDocRef = doc(db, "users", userId);
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 10); // Code expires in 10 minutes

    await updateDoc(userDocRef, {
        passwordReset: {
            code,
            expires: expires.getTime(),
        }
    });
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
    const q = query(
        usersCollection, 
        where("team", "==", team),
        where("role", "==", "team member")
    );
    const usersSnapshot = await getDocs(q);
    const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return usersList;
};

// Batching user operations

export const getUsersBatch = async (userIds) => {
    if (!userIds || userIds.length === 0) {
        return [];
    }
    
    const users = [];
    const userIdsChunks = [];
    
    // Split into chunks of 10
    for (let i = 0; i < userIds.length; i += 10) {
        userIdsChunks.push(userIds.slice(i, i + 10));
    }
    
    for (const chunk of userIdsChunks) {
        const usersCollection = collection(db, "users");
        const q = query(usersCollection, where(documentId(), "in", chunk));
        const usersSnapshot = await getDocs(q);
        const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        users.push(...usersList);
    }
    
    return users;
};
