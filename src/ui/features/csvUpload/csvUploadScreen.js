import React, { useState } from "react";
import {
    View,
    Text,
    Image,
    ActivityIndicator,
    TouchableOpacity,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

// Components
import { StatusBar, CustomButton, CustomAppbar, CustomOverlay} from '../../components';

// Design tokens
import {
    colors,
    screenStyles,
    CONSTANTS,
    commonPatterns
} from '../../design';

// Hook
import useCsvUpload from '../../../hooks/useCsvUpload';

/**
 * Cloud Upload Icon Component
 */

export default function CsvUploadScreen({ navigation }) {
    const {
        isProcessing,
        error,
        success,
        warnings,
        handleFileUpload,
        reset,
    } = useCsvUpload();

    // Track if a CSV has been uploaded (for UI updates)
    const [csvUploaded, setCsvUploaded] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState("");

    // Handle file upload
    const handleUploadPress = async () => {
        const file = await handleFileUpload(); // assuming your hook returns file details or triggers upload
        if (file) {
            setCsvUploaded(true);
            setUploadedFileName(file.name || "example.csv");
        }
    };

    // Handle delete CSV
    const handleDeleteCsv = () => {
        setCsvUploaded(false);
        setUploadedFileName("");
        reset();
    };

    const handleCloseOverlay = () => {
        reset();
    };

    const renderWarnings = () => {
        const { missingTickets, unmatchedUsers } = warnings;
        if (missingTickets.length === 0 && unmatchedUsers.length === 0) return null;

        return (
            <View style={styles.warningContainer}>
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

    const renderDescription = () => (
        <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Upload Your Jira Sprint Data</Text>
            <Text style={styles.descriptionText}>
                Export your Jira sprint data as CSV or XLSX and upload it here.
                The app will automatically calculate metrics for each team member.
            </Text>

            <View style={styles.requiredFieldsContainer}>
                <Text style={styles.requiredFieldsTitle}>Required CSV Columns:</Text>
                <Text style={styles.requiredField}>• Status</Text>
                <Text style={styles.requiredField}>• Resolution</Text>
                <Text style={styles.requiredField}>• Issue key</Text>
                <Text style={styles.requiredField}>• Assignee</Text>
                <Text style={styles.requiredField}>• Σ Original Estimate</Text>
                <Text style={styles.requiredField}>• Σ Time Spent</Text>
                <Text style={styles.requiredField}>• Custom field (Story Points)</Text>
            </View>
        </View>
    );

    return (
        <View style={commonPatterns.screenContainer}>
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                title={CONSTANTS.CSV_UPLOAD_TITLE}
                backIcon={CONSTANTS.ICON_CHEVRON_BACK}
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* ✅ Move everything inside ScrollView */}
                    <View style={styles.contentContainer}>
                        <View style={styles.iconContainer}>
                            <Image
                                source={require("../../../assets/cloud-upload.png")}
                                style={styles.uploadImage}
                                resizeMode="contain"
                            />
                        </View>

                        {/* Upload Button */}
                        <View style={styles.uploadButtonContainer}>
                            <CustomButton
                                title={csvUploaded ? "Replace 🔁" : "Select 📥"}
                                textStyle={styles.buttonText}
                                style={styles.uploadButton}
                                backgroundColor={colors.primary || '#2E4A7C'}
                                onPress={handleUploadPress}
                                disabled={isProcessing}
                            />
                        </View>

                        {/* File Type Support Text */}
                        <Text style={styles.supportText}>
                            File type only support CSV only
                        </Text>

                        {/* Rest of your content... */}
                        {csvUploaded && (
                            <Text style={[styles.supportText, { fontWeight: '600', color: colors.textPrimary }]}>
                                {uploadedFileName} is uploaded
                            </Text>
                        )}

                        {csvUploaded && (
                            <TouchableOpacity onPress={handleDeleteCsv}>
                                <Text style={{ color: colors.danger || 'red', textAlign: 'center', marginTop: 5 }}>
                                    Delete
                                </Text>
                            </TouchableOpacity>
                        )}

                        {isProcessing && (
                            <View style={styles.processingContainer}>
                                <ActivityIndicator size="large" color={colors.secondary} />
                                <Text style={styles.processingText}>
                                    {CONSTANTS.CSV_UPLOAD_PROCESSING || 'Processing your file...'}
                                </Text>
                            </View>
                        )}

                        {!isProcessing && !success && renderDescription()}
                        {success && renderWarnings()}
                    </View>
                </ScrollView>

                {/* Overlays stay outside ScrollView */}
                <CustomOverlay
                    visible={success}
                    onClose={handleCloseOverlay}
                    headerTitle={CONSTANTS.CSV_UPLOAD_SUCCESS_TITLE || 'Upload Successful'}
                    headerTitleStyle={screenStyles.successHeaderText}
                    button1Title={CONSTANTS.OVERLAY_OK_BUTTON || 'OK'}
                    button1OnPress={handleCloseOverlay}
                >
                    <Text style={styles.overlayBodyText}>
                        {CONSTANTS.CSV_UPLOAD_SUCCESS_MESSAGE || 'Your CSV file has been processed successfully.'}
                    </Text>
                </CustomOverlay>

                <CustomOverlay
                    visible={!!error}
                    onClose={handleCloseOverlay}
                    headerTitle={CONSTANTS.CSV_UPLOAD_ERROR_TITLE || 'Upload Failed'}
                    headerTitleStyle={screenStyles.darkHeaderText}
                    button1Title={CONSTANTS.OVERLAY_OK_BUTTON || 'OK'}
                    button1OnPress={handleCloseOverlay}
                >
                    <Text style={styles.overlayBodyText}>{error}</Text>
                </CustomOverlay>
            </KeyboardAvoidingView>
        </View>
    );
}


// Component-specific styles
const styles = {
    backButton: {
        position: 'absolute',
        left: 0,
        top: 10,
        padding: 10,
        zIndex: 10,
    },

    contentContainer: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
    },

    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
        marginRight: 15,
        marginBottom: 40,
    },

    uploadButtonContainer: {
        width: '70%',
        maxWidth: 280,
        marginBottom: 20,
        alignSelf: 'center',
        marginLeft: 35,
    },

    uploadButton: {
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },

    buttonText: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },

    supportText: {
        fontSize: 15,
        color: colors.gray?.[500] || '#9CA3AF',
        textAlign: 'center',
        marginBottom: 30,
        fontWeight: '400',
    },

    processingContainer: {
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 20,
    },

    processingText: {
        fontSize: 16,
        color: colors.secondary || '#4A6FA5',
        marginTop: 15,
        fontWeight: '500',
    },

    descriptionContainer: {
        width: '100%',
        marginTop: 20,
        paddingHorizontal: 10,
    },

    descriptionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.textPrimary || '#1F2937',
        marginBottom: 12,
        textAlign: 'left',
    },

    descriptionText: {
        fontSize: 15,
        color: colors.gray?.[700] || '#4B5563',
        lineHeight: 22,
        marginBottom: 20,
        textAlign: 'left',
    },

    requiredFieldsContainer: {
        backgroundColor: colors.info ? colors.info + '10' : '#E0E7FF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.info ? colors.info + '30' : '#C7D2FE',
    },

    requiredFieldsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.info || '#4F46E5',
        marginBottom: 10,
    },

    requiredField: {
        fontSize: 14,
        color: colors.gray?.[700] || '#4B5563',
        marginBottom: 4,
        paddingLeft: 5,
    },

    warningContainer: {
        backgroundColor: colors.warning ? colors.warning + '15' : '#FEF3C7',
        borderRadius: 12,
        padding: 20,
        marginTop: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.warning ? colors.warning + '30' : '#FCD34D',
        width: '100%',
    },

    warningSection: {
        marginBottom: 15,
    },

    warningTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.warning || '#F59E0B',
        marginBottom: 8,
    },

    warningText: {
        fontSize: 14,
        color: colors.gray?.[700] || '#4B5563',
        lineHeight: 20,
    },

    overlayBodyText: {
        fontSize: 16,
        color: colors.gray?.[700] || '#4B5563',
        textAlign: 'center',
        lineHeight: 22,
    },
};