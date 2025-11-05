import React, { useCallback } from "react";
import DashboardLayout from '../../components/layouts/dashboardLayout';
import CustomCard from '../../components/primitives/customCard';
import { CONSTANTS } from '../../design';
import { useDispatch, useSelector } from 'react-redux';
import { selectUsersLoading, refreshUsers as refreshUsersAction } from '../../../store/slices/usersSlice';

export default function UploadScreen({ navigation }) {
    // State, refs, variables
    const dispatch = useDispatch();
    const loading = useSelector(selectUsersLoading);

    // Custom functions
    const refreshUsers = useCallback(async () => {
        await dispatch(refreshUsersAction());
    }, [dispatch]);

    const handleSprintPress = useCallback((sprintValue) => {
        navigation.navigate(CONSTANTS.SCREEN_CSV_UPLOAD, { sprintId: sprintValue });
    }, [navigation]);

    return (
        <DashboardLayout
            title={CONSTANTS.JIRA_METRICS_TITLE}
            loading={loading}
            onRefresh={refreshUsers}
        >
            {CONSTANTS.SPRINT_OPTIONS.map((sprint) => (
                <CustomCard
                    key={sprint.value}
                    title={sprint.label}
                    subtitle={CONSTANTS.NO_EMAIL}
                    icon={CONSTANTS.ICON_PUSH_OUTLINE}
                    onPress={() => handleSprintPress(sprint.value)}
                />
            ))}
        </DashboardLayout>
    );
}