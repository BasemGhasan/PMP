import React, { useState, useCallback } from "react";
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
import CustomAppbar from '../../components/navigation/customAppbar';
import CustomCard from '../../components/primitives/customCard';
import Header from '../../components/navigation/header';
import {
    colors,
    screenStyles,
    commonPatterns,
    CONSTANTS,
    commonStyles,
    layout
} from '../../design';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';
import { selectUsersLoading, refreshUsers as refreshUsersAction } from '../../../store/slices/usersSlice';

export default function UploadScreen({ navigation }) {
    // State, refs, variables
    const dispatch = useDispatch();
    const currentUser = useSelector(selectUser);
    const loading = useSelector(selectUsersLoading);

    // Custom functions
    const refreshUsers = useCallback(async () => {
        await dispatch(refreshUsersAction());
    }, [dispatch]);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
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
                    title={CONSTANTS.JIRA_METRICS_TITLE}
                    style={screenStyles.UsersTitleContainer}
                />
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
                            <RefreshControl refreshing={loading} onRefresh={refreshUsers} />
                        }
                    >
                        <View
                            style={commonPatterns.horizontalPadding}
                        >
                            {CONSTANTS.SPRINT_OPTIONS.map((sprint) => (
                                <CustomCard
                                    key={sprint.value}
                                    title={sprint.label}
                                    subtitle={CONSTANTS.NO_EMAIL}
                                    icon={CONSTANTS.ICON_PUSH_OUTLINE}
                                    onPress={() => navigation.navigate(CONSTANTS.SCREEN_CSV_UPLOAD)}
                                />
                            ))}
                        </View>
                    </ScrollView>
                )}
            </KeyboardAvoidingView>
        </View>
    );
}