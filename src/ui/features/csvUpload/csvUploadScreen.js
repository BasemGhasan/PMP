import React from "react";
import {
    View,
    Text,
    ScrollView,
    StatusBar,
    ActivityIndicator,
} from 'react-native';

// Components
import CustomButton from '../../components/forms/customButton';
import CustomOverlay from '../../components/primitives/customOverlay';

// Design tokens
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
} from '../../design';

// Hook
import useCsvUpload from '../../../hooks/useCsvUpload';

/**
 * CSV Upload Screen
 * Allows Scrum Masters to upload Jira CSV/XLSX files
 * Automatically calculates team performance metrics
 */
export default function CsvUploadScreen() {
    // Use the CSV upload hook
    const {
        isProcessing,
        error,
        success,
        warnings,
        handleFileUpload,
        reset,
    } = useCsvUpload();

    /**
     * Handle closing the success/error overlay
     */
    const handleCloseOverlay = () => {
        reset();
    };

    /**
     * Render warning messages if any
     */
    const renderWarnings = () => {
        const { missingTickets, unmatchedUsers } = warnings;
        
        if (missingTickets.length === 0 && unmatchedUsers.length === 0) {
            return null;
        }

        return (
            <View style={styles.warningContainer}>
                {/* Missing tickets warning */}
                {missingTickets.length > 0 && (
                    <View style={styles.warningSection}>
                        <Text style={styles.warningTitle}>
                            {CONSTANTS.CSV_WARNING_MISSING_TICKETS}
                        </Text>
                        <Text style={styles.warningText}>
                            {missingTickets.slice(0, 10).join(', ')}
                            {missingTickets.length > 10 && `... and ${missingTickets.length - 10} more`}
                        </Text>
                    </View>
                )}

                {/* Unmatched users warning */}
                {unmatchedUsers.length > 0 && (
                    <View style={styles.warningSection}>
                        <Text style={styles.warningTitle}>
                            Unmatched Users (not in system):
                        </Text>
                        <Text style={styles.warningText}>
                            {unmatchedUsers.slice(0, 10).join(', ')}
                            {unmatchedUsers.length > 10 && `... and ${unmatchedUsers.length - 10} more`}
                        </Text>
                    </View>
                )}
            </View>
        );
    };

    // Render
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />

            <ScrollView 
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Header Section */}
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>
                        {CONSTANTS.CSV_UPLOAD_TITLE}
                    </Text>
                    <Text style={styles.headerDescription}>
                        {CONSTANTS.CSV_UPLOAD_DESCRIPTION}
                    </Text>
                </View>

                {/* Instructions Section */}
                <View style={styles.instructionsContainer}>
                    <Text style={styles.instructionsTitle}>
                        How it works:
                    </Text>
                    <Text style={styles.instructionText}>
                        1. Export your Jira sprint data as CSV or XLSX
                    </Text>
                    <Text style={styles.instructionText}>
                        2. Tap the "Select File" button below
                    </Text>
                    <Text style={styles.instructionText}>
                        3. The app will automatically calculate metrics for each team member
                    </Text>
                    <Text style={styles.instructionText}>
                        4. Results are saved to the database for use in dashboards
                    </Text>
                </View>

                {/* Required Columns Info */}
                <View style={styles.requiredColumnsContainer}>
                    <Text style={styles.requiredColumnsTitle}>
                        Required CSV Columns:
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Status
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Resolution
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Issue key
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Assignee
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Σ Original Estimate
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Σ Time Spent
                    </Text>
                    <Text style={styles.requiredColumnText}>
                        • Custom field (Story Points)
                    </Text>
                </View>

                {/* Upload Button */}
                <View style={styles.uploadButtonContainer}>
                    <CustomButton
                        title={CONSTANTS.CSV_UPLOAD_BUTTON}
                        textStyle={commonStyles.labelStyle}
                        style={styles.uploadButton}
                        backgroundColor={colors.secondary}
                        onPress={handleFileUpload}
                        disabled={isProcessing}
                    />
                </View>

                {/* Processing Indicator */}
                {isProcessing && (
                    <View style={styles.processingContainer}>
                        <ActivityIndicator size="large" color={colors.secondary} />
                        <Text style={styles.processingText}>
                            {CONSTANTS.CSV_UPLOAD_PROCESSING}
                        </Text>
                    </View>
                )}

                {/* Warnings Section (shown after successful upload) */}
                {success && renderWarnings()}
            </ScrollView>

            {/* Success Overlay */}
            <CustomOverlay
                visible={success}
                onClose={handleCloseOverlay}
                headerTitle={CONSTANTS.CSV_UPLOAD_SUCCESS_TITLE}
                headerTitleStyle={screenStyles.successHeaderText}
                button1Title={CONSTANTS.OVERLAY_OK_BUTTON}
                button1OnPress={handleCloseOverlay}
            >
                <Text style={styles.overlayBodyText}>
                    {CONSTANTS.CSV_UPLOAD_SUCCESS_MESSAGE}
                </Text>
            </CustomOverlay>

            {/* Error Overlay */}
            <CustomOverlay
                visible={!!error}
                onClose={handleCloseOverlay}
                headerTitle={CONSTANTS.CSV_UPLOAD_ERROR_TITLE}
                headerTitleStyle={screenStyles.darkHeaderText}
                button1Title={CONSTANTS.OVERLAY_OK_BUTTON}
                button1OnPress={handleCloseOverlay}
            >
                <Text style={styles.overlayBodyText}>
                    {error}
                </Text>
            </CustomOverlay>
        </View>
    );
}

// Component-specific styles
const styles = {
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingVertical: 20,
    },

    headerContainer: {
        marginTop: 20,
        marginBottom: 30,
        alignItems: 'center',
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.textPrimary,
        textAlign: 'center',
        marginBottom: 10,
    },

    headerDescription: {
        fontSize: 16,
        color: colors.gray[600],
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 10,
    },

    instructionsContainer: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
    },

    instructionsTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 15,
    },

    instructionText: {
        fontSize: 15,
        color: colors.gray[700],
        marginBottom: 10,
        lineHeight: 20,
    },

    requiredColumnsContainer: {
        backgroundColor: colors.info + '15', // 15% opacity
        borderRadius: 12,
        padding: 20,
        marginBottom: 30,
        borderWidth: 1,
        borderColor: colors.info + '30', // 30% opacity
    },

    requiredColumnsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.info,
        marginBottom: 12,
    },

    requiredColumnText: {
        fontSize: 14,
        color: colors.gray[700],
        marginBottom: 6,
    },

    uploadButtonContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },

    uploadButton: {
        borderRadius: 12,
        width: '100%',
        paddingVertical: 15,
        alignItems: 'center',
    },

    processingContainer: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
    },

    processingText: {
        fontSize: 16,
        color: colors.secondary,
        marginTop: 15,
        fontWeight: '500',
    },

    warningContainer: {
        backgroundColor: colors.warning + '15', // 15% opacity
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.warning + '30', // 30% opacity
    },

    warningSection: {
        marginBottom: 15,
    },

    warningTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.warning,
        marginBottom: 8,
    },

    warningText: {
        fontSize: 14,
        color: colors.gray[700],
        lineHeight: 20,
    },

    overlayBodyText: {
        fontSize: 16,
        color: colors.gray[700],
        textAlign: 'center',
        lineHeight: 22,
    },
};
