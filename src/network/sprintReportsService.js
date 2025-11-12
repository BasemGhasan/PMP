import { doc, setDoc, collection, getDoc, query, where, getDocs, orderBy, limit, deleteDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { CONSTANTS } from "../utils/constants";

/**
 * Create or update a sprint report document in Firestore
 * @param {string} sprintId - The sprint identifier (e.g., "24Q4.1" or auto-generated ID)
 * @param {object} reportData - The sprint report data containing members, task completion, etc.
 * @returns {Promise<string>} The document ID
 */
export const createSprintReport = async (sprintId, reportData) => {
    try {
        const reportsCollection = collection(db, CONSTANTS.COLLECTION_SPRINT_REPORTS);
        
        // Use sprintId as document ID if provided, otherwise let Firestore auto-generate
        const docRef = sprintId 
            ? doc(reportsCollection, sprintId)
            : doc(reportsCollection);
        
        // Prepare the document data
        const documentData = {
            sprintId: sprintId || CONSTANTS.CSV_UPLOAD_PLACEHOLDER_SPRINT_ID,
            uploadedAt: new Date().toISOString(), // Store as ISO string for consistency
            ...reportData,
        };
        
        // Write to Firestore
        await setDoc(docRef, documentData);
        
        return docRef.id;
    } catch (error) {
        console.error("Error creating sprint report:", error);
        throw error;
    }
};

/**
 * Retrieve a specific sprint report by ID
 * @param {string} reportId - The document ID or sprint ID
 * @returns {Promise<object|null>} The sprint report data or null if not found
 */
export const getSprintReport = async (reportId) => {
    try {
        const reportDocRef = doc(db, CONSTANTS.COLLECTION_SPRINT_REPORTS, reportId);
        const reportDoc = await getDoc(reportDocRef);
        
        if (reportDoc.exists()) {
            return { id: reportDoc.id, ...reportDoc.data() };
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error fetching sprint report:", error);
        throw error;
    }
};

/**
 * Get all sprint reports, ordered by upload date
 * @param {number} maxResults - Maximum number of results to return (default: 50)
 * @returns {Promise<Array>} Array of sprint report documents
 */
export const getAllSprintReports = async (maxResults = 50) => {
    try {
        const reportsCollection = collection(db, CONSTANTS.COLLECTION_SPRINT_REPORTS);
        const q = query(
            reportsCollection,
            orderBy("uploadedAt", "desc"),
            limit(maxResults)
        );
        
        const querySnapshot = await getDocs(q);
        const reportsList = querySnapshot.docs.map(doc => ({ 
            id: doc.id, 
            ...doc.data() 
        }));
        
        return reportsList;
    } catch (error) {
        console.error("Error fetching sprint reports:", error);
        throw error;
    }
};

/**
 * Delete a sprint report by ID
 * @param {string} reportId - The document ID or sprint ID to delete
 * @returns {Promise<void>}
 */
export const deleteSprintReport = async (reportId) => {
    try {
        const reportDocRef = doc(db, CONSTANTS.COLLECTION_SPRINT_REPORTS, reportId);
        await deleteDoc(reportDocRef);
        console.log("Sprint report deleted successfully");
    } catch (error) {
        console.error("Error deleting sprint report:", error);
        throw error;
    }
};

/**
 * Get sprint reports for a specific sprint ID
 * @param {string} sprintId - The sprint identifier to search for
 * @returns {Promise<Array>} Array of matching sprint report documents
 */
export const getSprintReportsBySprintId = async (sprintId) => {
    try {
        const reportsCollection = collection(db, CONSTANTS.COLLECTION_SPRINT_REPORTS);
        const q = query(
            reportsCollection,
            where("sprintId", "==", sprintId),
            orderBy("uploadedAt", "desc")
        );
        
        const querySnapshot = await getDocs(q);
        const reportsList = querySnapshot.docs.map(doc => ({ 
            id: doc.id, 
            ...doc.data() 
        }));
        
        return reportsList;
    } catch (error) {
        console.error("Error fetching sprint reports by sprint ID:", error);
        throw error;
    }

    
};

export const getFilteredSprintReportsForChart = async (userId, activeButton, isTeamMember, teamMembers = []) => {
    try {
        const reportsCollection = collection(db, CONSTANTS.COLLECTION_SPRINT_REPORTS);
        let q;

        if (activeButton === CONSTANTS.BUTTON_STATE_TEAM && !isTeamMember) {
            const memberIds = teamMembers.map(member => member.id);
            q = query(reportsCollection, where('teamMemberId', 'in', memberIds));
        } else {
            q = query(reportsCollection, where('teamMemberId', '==', userId));
        }

        const querySnapshot = await getDocs(q);
        const reports = querySnapshot.docs.map(doc => doc.data());

        return {
            reports,
            teamMembersCount: teamMembers.length,
        };
    } catch (error) {
        console.error("Error fetching filtered sprint reports for chart:", error);
        throw error;
    }
};
