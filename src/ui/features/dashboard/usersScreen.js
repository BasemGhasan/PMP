import React, { useState, useCallback } from "react";
import { View } from 'react-native';
import DashboardLayout from '../../components/layouts/dashboardLayout';
import CustomInput from '../../components/forms/customInput';
import CustomButton from '../../components/forms/customButton';
import CustomCard from '../../components/primitives/customCard';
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

    // Top content (search bar and add user button)
    const topContent = (
        <>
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
        </>
    );

    return (
        <DashboardLayout
            title={CONSTANTS.USERS_TITLE}
            loading={loading}
            onRefresh={refreshUsers}
            topContent={topContent}
        >
            {searchedUsers.map((user) => (
                <CustomCard
                    key={user.id}
                    title={user?.fullName || CONSTANTS.UNKNOWN_USER}
                    subtitle={user?.email || CONSTANTS.NO_EMAIL}
                    icon={CONSTANTS.ICON_CHEVRON_FORWARD}
                    onPress={currentUser?.role === CONSTANTS.ROLE_ADMIN ? () => navigation.navigate(CONSTANTS.SCREEN_EDIT_USER, { user }) : undefined}
                    user={user}
                />
            ))}
        </DashboardLayout>
    );
}