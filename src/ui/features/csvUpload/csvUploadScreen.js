import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    Image,
    ActivityIndicator,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';

import { SafeAreaView } from "react-native-safe-area-context";
import { CustomButton, CustomAppbar, CustomOverlay, CustomLink } from "../../components";
import { colors, screenStyles, CONSTANTS, commonPatterns, cloudUpload, layout } from "../../design";
import useCsvUpload from "../../../hooks/useCsvUpload";
import { getSprintReport, deleteSprintReport } from "../../../network/sprintReportsService";

export default function CsvUploadScreen({ route }) {
    const sprintId = route?.params?.sprintId || CONSTANTS.CSV_UPLOAD_PLACEHOLDER_SPRINT_ID;

    const { isProcessing, error, success, warnings, handleFileUpload, reset, fileName } = useCsvUpload(sprintId);

    const [csvUploaded, setCsvUploaded] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState("");
    const [isLoadingReport, setIsLoadingReport] = useState(true);
    const [deleteOverlayVisible, setDeleteOverlayVisible] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);


    // Check if a report already exists for this sprint
    useEffect(() => {
        const checkExistingReport = async () => {
            try {
                setIsLoadingReport(true);
                const existingReport = await getSprintReport(sprintId);
                if (existingReport && existingReport.members) {
                    // Report exists, show as uploaded
                    setCsvUploaded(true);
                    // Use the stored filename from Firestore
                    setUploadedFileName(existingReport.fileName || "");
                } else {
                    // No report exists
                    setCsvUploaded(false);
                    setUploadedFileName("");
                }
            } catch (error) {
                console.log("No existing report found or error:", error);
                setCsvUploaded(false);
                setUploadedFileName("");
            } finally {
                setIsLoadingReport(false);
            }
        };
        checkExistingReport();
    }, [sprintId]);

    const handleUploadPress = async () => {
        const fileInfo = await handleFileUpload();
        if (fileInfo) {
            setCsvUploaded(true);
            setUploadedFileName(fileInfo.name);
        }
    };

    const handleDeleteCsv = async () => {
        try {
            setIsDeleting(true);
            // Delete from Firestore
            await deleteSprintReport(sprintId);
            reset(true);

            // Clear local state
            setCsvUploaded(false);
            setUploadedFileName("");
            setDeleteOverlayVisible(false);
            reset();
        } catch (error) {
            console.error("Error deleting CSV:", error);
            alert("Failed to delete the CSV report. Please try again.");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleCloseOverlay = () => reset(false);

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
                            {missingTickets
                                .slice(0, CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS)
                                .join(", ")}
                            {missingTickets.length > CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS &&
                                ` ... and ${missingTickets.length - CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS} more`}
                        </Text>
                    </View>
                )}
                {unmatchedUsers.length > 0 && (
                    <View style={screenStyles.csvUploadWarningSection}>
                        <Text style={screenStyles.csvUploadWarningTitle}>
                            {CONSTANTS.CSV_UPLOAD_UNMATCHED_USERS_TITLE}
                        </Text>
                        <Text style={screenStyles.csvUploadWarningText}>
                            {unmatchedUsers
                                .slice(0, CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS)
                                .join(", ")}
                            {unmatchedUsers.length > CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS &&
                                ` ... and ${unmatchedUsers.length - CONSTANTS.CSV_UPLOAD_MAX_PREVIEW_ITEMS} more`}
                        </Text>
                    </View>
                )}
            </View>
        );
    };

    const renderDescription = () => (
        <View style={screenStyles.csvUploadDescriptionContainer}>
            <Text style={screenStyles.csvUploadDescriptionTitle}>
                {CONSTANTS.CSV_UPLOAD_HEADER_TITLE}
            </Text>
            <Text style={screenStyles.csvUploadDescriptionText}>
                Export your Jira sprint data as CSV or XLSX and upload it here.{"\n"}
                The app will automatically calculate metrics for each team member.
            </Text>
            <View style={screenStyles.csvUploadRequiredFieldsContainer}>
                <Text style={screenStyles.csvUploadRequiredFieldsTitle}>
                    {CONSTANTS.CSV_UPLOAD_REQUIRED_COLUMNS_TITLE}
                </Text>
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

    // Show loading indicator while checking for existing report
    if (isLoadingReport) {
        return (
            <View style={commonPatterns.screenContainer}>
                <SafeAreaView style={screenStyles.safeAreaTop} edges={["top"]} />
                <CustomAppbar
                    title={CONSTANTS.CSV_UPLOAD_TITLE}
                    backIcon={CONSTANTS.ICON_CHEVRON_BACK}
                />
                <View
                    style={[
                        screenStyles.csvUploadContentContainer,
                        { justifyContent: "center", alignItems: "center" },
                    ]}
                >
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            </View>
        );
    }

    return (
        <View style={commonPatterns.screenContainer}>
            <SafeAreaView style={screenStyles.safeAreaTop} edges={["top"]} />
            <CustomAppbar
                title={CONSTANTS.CSV_UPLOAD_TITLE}
                backIcon={CONSTANTS.ICON_CHEVRON_BACK}
            />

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
                                title={
                                    csvUploaded
                                        ? CONSTANTS.CSV_UPLOAD_BUTTON_REPLACE
                                        : CONSTANTS.CSV_UPLOAD_BUTTON_SELECT
                                }
                                textStyle={screenStyles.csvUploadButtonText}
                                style={screenStyles.csvUploadUploadButton}
                                backgroundColor={colors.primary}
                                onPress={handleUploadPress}
                                disabled={isProcessing}
                            />
                        </View>

                        {/* Support text */}
                        <Text style={screenStyles.csvUploadSupportText}>
                            {CONSTANTS.CSV_UPLOAD_SUPPORT_TEXT}
                        </Text>

                        {/* Show uploaded file info */}
                        {csvUploaded && (
                            <View style={screenStyles.csvUploadFileInfoContainer}>
                                {uploadedFileName ? (
                                    <Text style={screenStyles.csvUploadFileName}>
                                        Current file: {uploadedFileName}
                                    </Text>
                                ) : (
                                    <Text style={screenStyles.csvUploadFileName}>
                                        Current file: sprint_data.csv
                                    </Text>
                                )}
                                <View style={screenStyles.csvDeleteContainer}>
                                    <CustomLink
                                        text={CONSTANTS.DELETE_LINK}
                                        icon={CONSTANTS.ICON_TRASH_OUTLINE}
                                        style={screenStyles.csvDeleteStyle}
                                        textStyle={screenStyles.logoutTxt}
                                        iconSize={layout.icon.md}
                                        onPress={() => setDeleteOverlayVisible(true)}
                                    />
                                </View>
                            </View>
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
                        {(warnings?.missingTickets?.length > 0 || warnings?.unmatchedUsers?.length > 0)
                            ? renderWarnings()
                            : renderDescription()}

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

                {/* 🗑️ Delete Confirmation Overlay */}
                <CustomOverlay
                    visible={deleteOverlayVisible}
                    onClose={() => setDeleteOverlayVisible(false)}
                    headerTitle="Delete CSV Report"
                    headerTitleStyle={screenStyles.darkHeaderText}
                    button1Title="Delete"
                    button1OnPress={handleDeleteCsv}
                    button2Title="Cancel"
                    button2OnPress={() => setDeleteOverlayVisible(false)}
                    button2Disabled={isDeleting}
                    buttonsContainerStyle={screenStyles.csvDeleteButtonsContainer}
                >
                    <Text style={screenStyles.csvUploadOverlayBodyText}>
                        Are you sure you want to delete this CSV report? This action cannot be undone.
                    </Text>
                    {isDeleting && (
                        <ActivityIndicator
                            size="small"
                            color={colors.primary}
                            style={{ marginTop: 16 }}
                        />
                    )}
                </CustomOverlay>
            </KeyboardAvoidingView>
        </View>
    );
}
