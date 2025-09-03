import React, { useState, useEffect } from "react";
import {
    View,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView,
    ActivityIndicator,
    RefreshControl
} from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomAppbar from '../../components/CustomAppbar';
import CustomDropdown from '../../components/CustomDropdown';
import CustomButton from '../../components/CustomButton';
import CustomOverlay from '../../components/CustomOverlay';
import CustomCard from '../../components/CustomCard';
import Header from '../../components/Header';
import {
    colors,
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles,
    layout
} from '../../importing-tokens';
import { Ionicons } from "@expo/vector-icons";
import { getUsers } from "../../firebase/users";
import { useAuth } from "../../Hooks/useAuth";

export default function UsersScreen({navigation}) {
    const { user: currentUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const fetchUsers = async () => {
        try {
            const usersData = await getUsers();
            // Filter out the current user from the list
            const filteredUsers = usersData.filter(user => user.id !== currentUser.id);
            setUsers(filteredUsers);
        } catch (error) {
            console.error("Error fetching users: ", error);
        }
    };

    useEffect(() => {
        setIsLoading(true);
        fetchUsers().finally(() => setIsLoading(false));
    }, []);

    const onRefresh = React.useCallback(async () => {
        setIsRefreshing(true);
        await fetchUsers();
        setIsRefreshing(false);
    }, []);

    return (
        <View style={commonPatterns.screenContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                notificationIcon={STRINGS.ICON_NOTIFICATIONS_OUTLINE}
                profileIcon={STRINGS.ICON_PERSON_CIRCLE}
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <Header
                    title={STRINGS.USERS_TITLE}
                    style={screenStyles.UsersTitleContainer}
                />
                <View style={commonPatterns.horizontalPadding}>
                    <View style={commonStyles.card}>
                        <CustomInput
                            placeholder={STRINGS.SEARCH_PLACEHOLDER}
                            style={[commonPatterns.horizontalPadding, screenStyles.SearchBar]}
                        />
                    </View>
                    <CustomButton
                        title={STRINGS.ADD_NEW_USER_LABEL}
                        icon={<Ionicons name={STRINGS.ICON_ADD} size={layout.icon.sm} color={colors.white} />}
                        textStyle={commonStyles.labelStyle}
                        style={screenStyles.CreateUserBtns}
                        backgroundColor={colors.primary}
                        onPress={()=> navigation.navigate(STRINGS.SCREEN_CREATE_USER)}
                    />
                </View>
                {isLoading ? (
                    <View style={commonStyles.loadingContainer}>
                        <ActivityIndicator size="large" color={colors.primary} />
                    </View>
                ) : (
                    <ScrollView
                        contentContainerStyle={screenStyles.editProfileScrollContainer}
                        showsVerticalScrollIndicator={true}
                        keyboardShouldPersistTaps="handled"
                        refreshControl={
                            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
                        }
                    >
                        <View
                            style={commonPatterns.horizontalPadding}
                        >
                            {users.map((user) => (
                                <CustomCard
                                    key={user.id}
                                    title={user.fullName}
                                    subtitle={user.email}
                                    icon={STRINGS.ICON_CHEVRON_FORWARD}
                                    onPress={() => navigation.navigate(STRINGS.SCREEN_EDIT_USER, { user })}
                                />
                            ))}
                        </View>
                    </ScrollView>
                )}
            </KeyboardAvoidingView>
        </View>
    );
}