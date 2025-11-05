import React from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    ActivityIndicator,
    RefreshControl
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from 'react-redux';
import CustomAppbar from '../navigation/customAppbar';
import Header from '../navigation/header';
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles
} from '../../design';
import { selectUser } from '../../../store/slices/authSlice';

/**
 * Reusable Dashboard Layout Component
 * 
 * Provides consistent layout structure for dashboard screens with:
 * - Status bar, SafeAreaView, and CustomAppbar
 * - Header with title
 * - Optional top content (search bars, action buttons, etc.)
 * - Scrollable content area with loading state
 * - Pull-to-refresh functionality
 */
const DashboardLayout = ({
    title,
    children,
    topContent,
    loading = false,
    onRefresh,
    headerStyle
}) => {
    // State, refs, variables
    const currentUser = useSelector(selectUser);
    
    // Custom functions
    const profileImageUrl = currentUser?.profilePicture 
        ? `data:image/jpeg;base64,${currentUser.profilePicture}` 
        : null;

    // Return JSX
    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
            <CustomAppbar
                notificationIcon={CONSTANTS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={CONSTANTS.ICON_PERSON_CIRCLE}
                profileImageUrl={currentUser?.profilePicture ? `data:image/jpeg;base64,${currentUser?.profilePicture}` : null}
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <Header
                    title={title}
                    style={headerStyle || screenStyles.UsersTitleContainer}
                />
                {topContent && (
                    <View style={commonPatterns.horizontalPadding}>
                        {topContent}
                    </View>
                )}
                {loading ? (
                    <View style={commonStyles.loadingContainer}>
                        <ActivityIndicator size="large" color={colors.primary} />
                    </View>
                ) : (
                    <ScrollView
                        contentContainerStyle={screenStyles.editProfileScrollContainer}
                        showsVerticalScrollIndicator={true}
                        keyboardShouldPersistTaps="handled"
                        refreshControl={
                            onRefresh ? (
                                <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                            ) : undefined
                        }
                    >
                        <View style={commonPatterns.horizontalPadding}>
                            {children}
                        </View>
                    </ScrollView>
                )}
            </KeyboardAvoidingView>
        </View>
    );
};

export default DashboardLayout;
