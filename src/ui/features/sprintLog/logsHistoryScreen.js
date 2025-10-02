import React, { useState, useEffect } from "react";
import {
    View,
    ActivityIndicator,
    FlatList,
    Text
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomCard from '../../components/primitives/customCard';
import { useAuth } from '../authentication/context/useAuth';
import { useLogs } from "./context/useLogs";
import {
    colors,
    screenStyles,
    CONSTANTS,
    commonStyles,
} from '../../design';

export default function LogsHistoryScreen() {
    const navigation = useNavigation();
    const { user } = useAuth();
    const { logs, loading, loadingMore, hasMore, loadMoreLogs } = useLogs();
    const [sprints, setSprints] = useState([]);

    useEffect(() => {
        const sprintsMap = new Map();

        logs.forEach(log => {
            const { sprint, createdAt } = log;
            // Ensure createdAt is a Date object before calling toDate
            const date = createdAt && typeof createdAt.toDate === 'function' ? createdAt.toDate() : new Date(createdAt);

            if (sprintsMap.has(sprint)) {
                const existing = sprintsMap.get(sprint);
                if (date > existing.latestDate) {
                    sprintsMap.set(sprint, { ...existing, latestDate: date });
                }
            } else {
                sprintsMap.set(sprint, {
                    sprintNumber: sprint,
                    latestDate: date,
                    logCount: 1,
                });
            }
        });

        const sprintsData = Array.from(sprintsMap.values()).sort((a, b) => b.sprintNumber - a.sprintNumber);
        setSprints(sprintsData);
    }, [logs]);

    const formatDate = (date) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString(undefined, options);
    };

    const renderFooter = () => {
        if (!loadingMore) return null;
        return (
            <View style={commonStyles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={{ marginTop: 10, color: colors.textSecondary }}>
                    Loading more logs...
                </Text>
            </View>
        );
    };

    if (loading) {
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
                        onPress={() => navigation.navigate(CONSTANTS.SCREEN_EDIT_LOG, { sprintNumber: item.sprintNumber })}
                    />
                )}
                contentContainerStyle={screenStyles.LogsHistoryContainer}
                // Infinite scroll optimizations
                onEndReached={hasMore ? loadMoreLogs : null}
                onEndReachedThreshold={0.1}
                ListFooterComponent={renderFooter}
                // Performance optimizations
                initialNumToRender={20}
                maxToRenderPerBatch={10}
                windowSize={8}
                removeClippedSubviews={true}
                getItemLayout={(data, index) => ({
                    length: 80, // Approximate height of CustomCard
                    offset: 80 * index,
                    index,
                })}
            />
    );
}
