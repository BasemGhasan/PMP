import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import Header from './Header';
import LineChart from './LineChart';
import CustomCard from './CustomCard';
import {
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles,
    layout,
    colors,
} from '../importing-tokens';

const ChartsForm = ({ label, data, minScore, maxScore }) => {
    const { datasets, labels } = data;
    let topPerformer = '';
    let averageScore = '';

    if (datasets && datasets.length > 0 && datasets[0].data && datasets[0].data.length > 0) {
        const scores = datasets[0].data;
        const totalScore = scores.reduce((acc, score) => acc + score, 0);
        averageScore = (totalScore / scores.length).toFixed(2);

        const maxScore = Math.max(...scores);
        const maxScoreIndex = scores.indexOf(maxScore);
        if (labels && labels.length > maxScoreIndex) {
            topPerformer = `${labels[maxScoreIndex]}: ${maxScore}`;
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
                        <LineChart data={data} minScore={minScore} maxScore={maxScore} />
                    ) : (
                        <Text>{STRINGS.NO_DATA_AVAILABLE}</Text>
                    )}
                </View>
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
            </View>
    );
};

export default ChartsForm;