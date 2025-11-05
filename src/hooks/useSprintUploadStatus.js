import { useState, useEffect, useCallback } from 'react';
import { getAllSprintReports } from '../network/sprintReportsService';

/**
 * Custom hook to fetch and manage sprint upload status
 * 
 * Fetches all sprint reports from Firebase and creates a lookup map
 * to quickly determine if a sprint has been uploaded or not.
 * 
 * @returns {Object} - Contains uploadedSprints Set, loading state, and refresh function
 */
export const useSprintUploadStatus = () => {
    // State, refs, variables
    const [uploadedSprints, setUploadedSprints] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Custom functions
    const fetchSprintReports = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            
            const reports = await getAllSprintReports();
            
            // Create a Set of uploaded sprint IDs for O(1) lookup
            const sprintIds = new Set(
                reports
                    .map(report => report.sprintId)
                    .filter(Boolean) // Remove any null/undefined values
            );
            
            setUploadedSprints(sprintIds);
        } catch (err) {
            console.error('Error fetching sprint upload status:', err);
            setError(err);
        } finally {
            setLoading(false);
        }
    }, []);

    // useEffect and lifecycle hooks
    useEffect(() => {
        fetchSprintReports();
    }, [fetchSprintReports]);

    return {
        uploadedSprints,
        loading,
        error,
        refresh: fetchSprintReports,
    };
};
