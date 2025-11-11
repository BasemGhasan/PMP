import React, { useCallback, useState } from "react";
import {
    View,
    ActivityIndicator,
    FlatList,
    Text,
    RefreshControl
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomCard from '../../components/primitives/customCard';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';
import {
    selectLogsLoading,
    selectLogsLoadingMore,
    selectLogsHasMore,
    loadMoreLogs,
    refreshLogs // Import refreshLogs
} from '../../../store/slices/logsSlice';
import useSprintAggregation from "../../../hooks/useSprintAggregation";
import {
    colors,
    screenStyles,
    CONSTANTS,
    commonStyles,
} from '../../design';

export default function LogsHistoryScreen() {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const user = useSelector(selectUser);
    const loading = useSelector(selectLogsLoading);
    const loadingMore = useSelector(selectLogsLoadingMore);
    const hasMore = useSelector(selectLogsHasMore);
    const sprints = useSprintAggregation();
    const [refreshing, setRefreshing] = useState(false);

    const loadMoreLogsHandler = () => {
        if (hasMore && !loadingMore) {
            dispatch(loadMoreLogs(user));
        }
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await dispatch(refreshLogs(user)); //  Use refreshLogs, not fetchLogs/loadMoreLogs
        } finally {
            setRefreshing(false);
        }
    }, [dispatch, user]);

    const formatDate = (date) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString(undefined, options);
    };

    const renderFooter = () => {
        if (!loadingMore) return null;
        return (
            <View style={commonStyles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={commonStyles.emptyStateText}>
                    Loading more logs...
                </Text>
            </View>
        );
    };

    if (loading && !refreshing) {
        return (
            <View style={commonStyles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <FlatList
            data={sprints}
            keyExtractor={(item) => item.sprintNumber.toString()}
            renderItem={({ item }) => (
                <CustomCard
                    style={screenStyles.LogsList}
                    title={CONSTANTS.SPRINT_CARD_TITLE.replace('%s', item.sprintNumber)}
                    subtitle={CONSTANTS.SPRINT_CARD_SUBTITLE.replace('%s', formatDate(item.latestDate))}
                    icon="chevron-forward"
                    onPress={() =>
                        navigation.navigate(CONSTANTS.SCREEN_EDIT_LOG, {
                            sprintNumber: item.sprintNumber,
                        })
                    }
                />
            )}
            contentContainerStyle={screenStyles.LogsHistoryContainer}
            onEndReached={loadMoreLogsHandler}
            onEndReachedThreshold={0.1}
            ListFooterComponent={renderFooter}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={[colors.primary]}
                    tintColor={colors.primary}
                />
            }
            initialNumToRender={20}
            maxToRenderPerBatch={10}
            windowSize={8}
            removeClippedSubviews
            getItemLayout={(data, index) => ({
                length: 80,
                offset: 80 * index,
                index,
            })}
        />
    );
}
