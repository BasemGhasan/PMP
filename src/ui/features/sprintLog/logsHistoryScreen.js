import React, { useState, useEffect } from "react";
import {
    View,
    ActivityIndicator,
    FlatList
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomCard from '../../components/primitives/customCard';
import SafeScreen from '../../components/primitives/safeScreen';
import { getAllLogs } from '../../../network/logsService';
import { getUsersInTeam } from '../../../network/usersService';
import { useAuth } from '../authentication/context/useAuth';
import {
    colors,
    screenStyles,
    CONSTANTS,
    commonStyles,
} from '../../design';

export default function LogsHistoryScreen() {
    const navigation = useNavigation();
    const { user } = useAuth();
    const [sprints, setSprints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                let logs = await getAllLogs();

                if (user) {
                    if (user.role === CONSTANTS.ROLE_MANAGER) {
                        const teamMembers = await getUsersInTeam(user.team);
                        const teamMemberIds = teamMembers.map(member => member.id);
                        logs = logs.filter(log => teamMemberIds.includes(log.teamMember));
                    } else if (user.role === CONSTANTS.ROLE_TEAM_MEMBER) {
                        logs = logs.filter(log => log.teamMember === user.id);
                    }
                }

                const sprintsMap = new Map();

                logs.forEach(log => {
                    const { sprint, createdAt } = log;
                    const date = createdAt.toDate();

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
            } catch (error) {
                console.error("Error fetching logs:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchLogs();
        }
    }, [user]);

    const formatDate = (date) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString(undefined, options);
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
            />
    );
}
