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
import { CustomButton, CustomAppbar, CustomOverlay } from "../../components";
import { colors, screenStyles, CONSTANTS, commonPatterns, cloudUpload } from "../../design";
import useCsvUpload from "../../../hooks/useCsvUpload";

export default function CsvUploadScreen({ route }) {

    const sprintId = route?.params?.sprintId || CONSTANTS.CSV_UPLOAD_PLACEHOLDER_SPRINT_ID;
    const { isProcessing, error, success, warnings, handleFileUpload, reset } = useCsvUpload(sprintId);
    const [csvUploaded, setCsvUploaded] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState("");

    const handleUploadPress = async () => {
        const file = await handleFileUpload();
        if (file) {
            setCsvUploaded(true);
            setUploadedFileName(file.name || "example.csv");
        }
    };

    const handleDeleteCsv = () => {
        setCsvUploaded(false);
        setUploadedFileName("");
        reset();
    };

    const handleCloseOverlay = () => reset();

    const renderWarnings = () => {
        const { missingTickets = [], unmatchedUsers = [] } = warnings || {};
        if (!missingTickets.length && !unmatchedUsers.length) return null;

        return (
            <View style={screenStyles.csvUploadWarningContainer}>
                {missingTickets.length > 0 && (
                    <View style={screenStyles.csvUploadWarningSection}>
                        <Text style={screenStyles.csvUploadWarningTitle}>
                            {CONSTANTS.CSV_WARNING_MISSING_TICKETS}
                        </Text>
                        <Text style={screenStyles.csvUploadWarningText}>
                            {missingTickets.slice(0, CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS).join(", ")}
                            {missingTickets.length > CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS && `... and ${missingTickets.length - CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS} more`}
                        </Text>
                    </View>
                )}
                {unmatchedUsers.length > 0 && (
                    <View style={screenStyles.csvUploadWarningSection}>
                        <Text style={screenStyles.csvUploadWarningTitle}>{CONSTANTS.CSV_UPLOAD_UNMATCHED_USERS_TITLE}</Text>
                        <Text style={screenStyles.csvUploadWarningText}>
                            {unmatchedUsers.slice(0, CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS).join(", ")}
                            {unmatchedUsers.length > CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS && `... and ${unmatchedUsers.length - CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS} more`}
                        </Text>
                    </View>
                )}
            </View>
        );
    };

    const renderDescription = () => (
        <View style={screenStyles.csvUploadDescriptionContainer}>
            <Text style={screenStyles.csvUploadDescriptionTitle}>{CONSTANTS.CSV_UPLOAD_HEADER_TITLE}</Text>
            <Text style={screenStyles.csvUploadDescriptionText}>
                Export your Jira sprint data as CSV or XLSX and upload it here.{"\n"}
                The app will automatically calculate metrics for each team member.
            </Text>

            <View style={screenStyles.csvUploadRequiredFieldsContainer}>
                <Text style={screenStyles.csvUploadRequiredFieldsTitle}>{CONSTANTS.CSV_UPLOAD_REQUIRED_COLUMNS_TITLE}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_STATUS}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_RESOLUTION}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_ISSUE_KEY}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_ASSIGNEE}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_ORIGINAL_ESTIMATE}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_TIME_SPENT}</Text>
                <Text style={screenStyles.csvUploadRequiredField}>• {CONSTANTS.CSV_COL_STORY_POINTS}</Text>
            </View>
        </View>
    );

    return (
        <View style={commonPatterns.screenContainer}>
            <SafeAreaView style={screenStyles.safeAreaTop} edges={["top"]} />
            <CustomAppbar title={CONSTANTS.CSV_UPLOAD_TITLE} backIcon={CONSTANTS.ICON_CHEVRON_BACK} />

            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.csvUploadScrollContent}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={screenStyles.csvUploadContentContainer}>
                        {/* Upload Icon */}
                        <View style={screenStyles.csvUploadIconContainer}>
                            <Image
                                source={cloudUpload}
                                style={screenStyles.csvUploadUploadImage}
                                resizeMode="contain"
                            />
                        </View>

                        {/* Upload / Replace Button */}
                        <View style={screenStyles.csvUploadUploadButtonContainer}>
                            <CustomButton
                                title={csvUploaded ? CONSTANTS.CSV_UPLOAD_BUTTON_REPLACE : CONSTANTS.CSV_UPLOAD_BUTTON_SELECT}
                                textStyle={screenStyles.csvUploadButtonText}
                                style={screenStyles.csvUploadUploadButton}
                                backgroundColor={colors.primary}
                                onPress={handleUploadPress}
                                disabled={isProcessing}
                            />
                        </View>

                        {/* Support text */}
                        <Text style={screenStyles.csvUploadSupportText}>{CONSTANTS.CSV_UPLOAD_SUPPORT_TEXT}</Text>

                        {/* Show uploaded file info */}
                        {csvUploaded && (
                            <>
                                <Text style={[screenStyles.csvUploadSupportText, { fontWeight: "600", color: colors.textPrimary }]}>
                                    {uploadedFileName} {CONSTANTS.CSV_UPLOAD_FILE_UPLOADED_SUFFIX}
                                </Text>
                                <TouchableOpacity onPress={handleDeleteCsv}>
                                    <Text style={screenStyles.csvUploadDeleteLink}>{CONSTANTS.CSV_UPLOAD_DELETE}</Text>
                                </TouchableOpacity>
                            </>
                        )}

                        {/* Processing state */}
                        {isProcessing && (
                            <View style={screenStyles.csvUploadProcessingContainer}>
                                <ActivityIndicator size="large" color={colors.secondary} />
                                <Text style={screenStyles.csvUploadProcessingText}>
                                    {CONSTANTS.CSV_UPLOAD_PROCESSING}
                                </Text>
                            </View>
                        )}

                        {/* Warnings or description */}
                        {success ? renderWarnings() : renderDescription()}
                    </View>
                </ScrollView>

                {/* ✅ Success Overlay */}
                <CustomOverlay
                    visible={success}
                    onClose={handleCloseOverlay}
                    headerTitle={CONSTANTS.CSV_UPLOAD_SUCCESS_TITLE}
                    headerTitleStyle={screenStyles.successHeaderText}
                    button1Title={CONSTANTS.OVERLAY_OK_BUTTON}
                    button1OnPress={handleCloseOverlay}
                >
                    <Text style={screenStyles.csvUploadOverlayBodyText}>
                        {CONSTANTS.CSV_UPLOAD_SUCCESS_MESSAGE}
                    </Text>
                </CustomOverlay>

                {/* ❌ Error Overlay */}
                <CustomOverlay
                    visible={!!error}
                    onClose={handleCloseOverlay}
                    headerTitle={CONSTANTS.CSV_UPLOAD_ERROR_TITLE}
                    headerTitleStyle={screenStyles.darkHeaderText}
                    button1Title={CONSTANTS.OVERLAY_OK_BUTTON}
                    button1OnPress={handleCloseOverlay}
                >
                    <Text style={screenStyles.csvUploadOverlayBodyText}>{error}</Text>
                </CustomOverlay>
            </KeyboardAvoidingView>
        </View>
    );
}

