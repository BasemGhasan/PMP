import { doc, setDoc, collection, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import bcrypt from 'bcryptjs';

export const getUsers = async () => {
    const usersCollection = collection(db, "users");
    const usersSnapshot = await getDocs(usersCollection);
    const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return usersList;
};

export const createUser = async (userData) => {
    const { email, password, fullName, role, team } = userData;

    // Hash the password
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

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
        const salt = bcrypt.genSaltSync(10);
        updateData.password = bcrypt.hashSync(updateData.password, salt);
    } else {
        // Otherwise, remove the password field from the update data to avoid overwriting it.
        delete updateData.password;
    }

    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, updateData);
};
