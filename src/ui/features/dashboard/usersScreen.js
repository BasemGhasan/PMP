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
import CustomInput from '../../components/forms/customInput';
import CustomAppbar from '../../components/navigation/customAppbar';
import CustomButton from '../../components/forms/customButton';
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
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';
import { selectUsers, selectUsersLoading, refreshUsers as refreshUsersAction } from '../../../store/slices/usersSlice';

export default function UsersScreen({navigation}) {
    // State, refs, variables
    const dispatch = useDispatch();
    const currentUser = useSelector(selectUser);
    const users = useSelector(selectUsers);
    const loading = useSelector(selectUsersLoading);
    const [searchQuery, setSearchQuery] = useState('');

    // Custom functions
    const refreshUsers = useCallback(async () => {
        await dispatch(refreshUsersAction());
    }, [dispatch]);

    const filteredUsers = users.filter(user => {
        if (!currentUser) return false;
        if (currentUser?.role === CONSTANTS.ROLE_ADMIN) {
            return user?.id !== currentUser?.id;
        }
        return user?.team === currentUser?.team && user?.id !== currentUser?.id;
    });

    const searchedUsers = filteredUsers.filter(user =>
        user?.fullName?.toLowerCase().startsWith(searchQuery.toLowerCase())
    );

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']}/>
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
                    title={CONSTANTS.USERS_TITLE}
                    style={screenStyles.UsersTitleContainer}
                />
                <View style={commonPatterns.horizontalPadding}>
                    <View style={commonStyles.card}>
                        <CustomInput
                            placeholder={CONSTANTS.SEARCH_PLACEHOLDER}
                            style={[commonPatterns.horizontalPadding, screenStyles.SearchBar]}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                    {currentUser?.role === CONSTANTS.ROLE_ADMIN && (
                        <CustomButton
                            title={CONSTANTS.ADD_NEW_USER_LABEL}
                            icon={<Ionicons name={CONSTANTS.ICON_ADD} size={layout.icon.sm} color={colors.white} />}
                            textStyle={commonStyles.labelStyle}
                            style={screenStyles.CreateUserBtns}
                            backgroundColor={colors.primary}
                            onPress={()=> navigation.navigate(CONSTANTS.SCREEN_CREATE_USER)}
                        />
                    )}
                </View>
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
                            {searchedUsers.map((user) => (
                                <CustomCard
                                    key={user?.id || Math.random()}
                                    title={user?.fullName || CONSTANTS.UNKNOWN_USER}
                                    subtitle={user?.email || CONSTANTS.NO_EMAIL}
                                    icon={CONSTANTS.ICON_CHEVRON_FORWARD}
                                    onPress={currentUser?.role === CONSTANTS.ROLE_ADMIN ? () => navigation.navigate(CONSTANTS.SCREEN_EDIT_USER, { user }) : undefined}
                                    user={user}
                                />
                            ))}
                        </View>
                    </ScrollView>
                )}
            </KeyboardAvoidingView>
        </View>
    );
}