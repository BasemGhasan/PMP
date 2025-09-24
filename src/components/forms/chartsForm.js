import React, { useRef } from 'react';
import { View, Text, ActivityIndicator, Animated } from 'react-native';
import Header from '../ui/header';
import LineChart from '../charts/lineChart';
import CustomCard from '../ui/customCard';
import {
    screenStyles,
    STRINGS,
    commonStyles,
    colors,
    componentStyles,
} from '../../design/tokens';

const ChartsForm = ({ label, data, activeButton, sprintsWithMissingLogs = [], aiInsight, isInsightLoading, onRefreshInsight }) => {
    const { datasets, labels } = data;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    let topPerformer = '';
    let averageScore = '';
    const isTeamView = activeButton === STRINGS.BUTTON_STATE_TEAM;

    const handleRefreshPress = () => {
        onRefreshInsight();
        Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start(() => {
            rotateAnim.setValue(0);
        });
    };

    // Rotation interpolation
    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    if (datasets && datasets.length > 0 && datasets[0].data && datasets[0].data.length > 0) {
        const scores = datasets[0].data;
        const totalScore = scores.reduce((acc, score) => acc + score, 0);
        averageScore = (totalScore / scores.length).toFixed(2);

        const maxScoreValue = Math.max(...scores);
        const maxScoreIndex = scores.indexOf(maxScoreValue);
        if (labels && labels.length > maxScoreIndex) {
            topPerformer = `${labels[maxScoreIndex]}: ${maxScoreValue}`;
        }
    }

    return (
        <View style={screenStyles.chartContainer}>
            <Header
                title={label}
                style={screenStyles.ChartHeader}
            />
            <View style={screenStyles.placeholdingChartContainer}>
                {data.labels.length > 0 ? (
                    <LineChart data={data} />
                ) : (
                    <Text>{STRINGS.NO_DATA_AVAILABLE}</Text>
                )}
            </View>
            <View>
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.PREFORMANCE_STATUS}
                        titleStyle={commonStyles.subtitle}
                        subtitle={topPerformer}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={STRINGS.AVG_STATUS}
                        titleStyle={commonStyles.subtitle}
                        subtitle={averageScore}
                    />
                </View>
                <CustomCard
                    style={screenStyles.insightCard}
                    title={STRINGS.AI_INSIGHT}
                    titleStyle={commonStyles.subtitle}
                    subtitle={isInsightLoading ? <ActivityIndicator color={colors.primary} /> : aiInsight}
                    icon={STRINGS.ICON_REFRESH}
                    iconStyle={{ transform: [{ rotate }] }}
                    onPress={handleRefreshPress}
                />
                {sprintsWithMissingLogs.length > 0 && (
                    <Text style={componentStyles.warningText}>
                        * Missing logs for sprint/s{' '}
                        {sprintsWithMissingLogs.map((sprint, index) => (
                            <Text key={sprint}>
                                <Text style={{ fontWeight: 'bold' }}>{sprint}</Text>
                                {index < sprintsWithMissingLogs.length - 1 ? ', ' : ''}
                            </Text>
                        ))}
                        . This data inconsistency might effect the insights accuracy
                    </Text>
                )}
            </View>
        </View>
    );
};

export default ChartsForm;