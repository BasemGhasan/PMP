import React, { useCallback, useMemo } from "react";
import DashboardLayout from '../../components/layouts/dashboardLayout';
import CustomCard from '../../components/primitives/customCard';
import { CONSTANTS, colors } from '../../design';
import { useDispatch, useSelector } from 'react-redux';
import { selectUsersLoading, refreshUsers as refreshUsersAction } from '../../../store/slices/usersSlice';
import { useSprintUploadStatus } from '../../../hooks/useSprintUploadStatus';

export default function UploadScreen({ navigation }) {
    // State, refs, variables
    const dispatch = useDispatch();
    const loading = useSelector(selectUsersLoading);
    const { uploadedSprints, loading: sprintsLoading, refresh: refreshSprints } = useSprintUploadStatus();

    // Derived variables with useMemo
    const isLoading = useMemo(() => loading || sprintsLoading, [loading, sprintsLoading]);

    // Custom functions
    const handleRefresh = useCallback(async () => {
        await Promise.all([
            dispatch(refreshUsersAction()),
            refreshSprints()
        ]);
    }, [dispatch, refreshSprints]);

    const handleSprintPress = useCallback((sprintValue) => {
        navigation.navigate(CONSTANTS.SCREEN_CSV_UPLOAD, { sprintId: sprintValue });
    }, [navigation]);

    const getSprintDisplayInfo = useCallback((sprintValue) => {
        const isUploaded = uploadedSprints.has(sprintValue);
        return {
            subtitle: isUploaded ? CONSTANTS.SPRINT_STATUS_UPLOADED : CONSTANTS.SPRINT_STATUS_NOT_UPLOADED,
            subtitleStyle: {
                color: isUploaded ? colors.success : colors.error
            }
        };
    }, [uploadedSprints]);

    // Return JSX
    return (
        <DashboardLayout
            title={CONSTANTS.JIRA_METRICS_TITLE}
            loading={isLoading}
            onRefresh={handleRefresh}
        >
            {CONSTANTS.SPRINT_OPTIONS.map((sprint) => {
                const { subtitle, subtitleStyle } = getSprintDisplayInfo(sprint.value);
                return (
                    <CustomCard
                        key={sprint.value}
                        title={sprint.label}
                        subtitle={subtitle}
                        subtitleStyle={subtitleStyle}
                        icon={CONSTANTS.ICON_PUSH_OUTLINE}
                        onPress={() => handleSprintPress(sprint.value)}
                    />
                );
            })}
        </DashboardLayout>
    );
}