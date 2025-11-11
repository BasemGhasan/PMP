import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import Header from '../navigation/header';
import LineChart from '../charts/lineChart';
import BarChart from '../charts/barChart';
import CustomCard from '../primitives/customCard';
import { useRefreshAnimation } from '../../../hooks/useRefreshAnimation';
import {
    screenStyles,
    CONSTANTS,
    commonStyles,
    colors,
    componentStyles,
} from '../../design';

const ChartsForm = ({ label, data, activeButton, sprintsWithMissingLogs = [], aiInsight, isInsightLoading, onRefreshInsight, chartType = 'line', incompleteStoryIds = [] }) => {
    const { datasets, labels } = data;
    const { rotate, triggerRefresh } = useRefreshAnimation(onRefreshInsight);
    let topPerformer = '';
    let averageScore = '';
    const isTeamView = activeButton === CONSTANTS.BUTTON_STATE_TEAM;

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
                    chartType === 'bar' ? (
                        <BarChart data={data} />
                    ) : (
                        <LineChart data={data} />
                    )
                ) : (
                    <Text>{CONSTANTS.NO_CHARTS_DATA_AVAILABLE}</Text>
                )}
            </View>
            <View>
                <View style={commonStyles.flexRowSpaceBetween}>
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.PREFORMANCE_STATUS}
                        titleStyle={commonStyles.subtitle}
                        subtitle={topPerformer}
                    />
                    <CustomCard
                        style={screenStyles.logsPercentage}
                        title={CONSTANTS.AVG_STATUS}
                        titleStyle={commonStyles.subtitle}
                        subtitle={averageScore}
                    />
                </View>
                <CustomCard
                    style={screenStyles.insightCard}
                    title={CONSTANTS.AI_INSIGHT}
                    titleStyle={commonStyles.subtitle}
                    subtitle={data.labels.length === 0 ? CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE : (isInsightLoading ? <ActivityIndicator color={colors.primary} /> : aiInsight)}
                    icon={CONSTANTS.ICON_REFRESH}
                    iconStyle={{ transform: [{ rotate }] }}
                    onPress={triggerRefresh}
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
                {incompleteStoryIds.length > 0 && (
                    <Text style={componentStyles.warningText}>
                        * Incomplete story/stories:{' '}
                        {incompleteStoryIds.map((storyId, index) => (
                            <Text key={storyId}>
                                <Text style={{ fontWeight: 'bold' }}>{storyId}</Text>
                                {index < incompleteStoryIds.length - 1 ? ', ' : ''}
                            </Text>
                        ))}
                    </Text>
                )}
            </View>
        </View>
    );
};

export default ChartsForm;