import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import Header from './Header';
import LineChart from './LineChart';
import CustomCard from './CustomCard';
import geminiApiClient from '../services/gemini';
import {
    screenStyles,
    STRINGS,
    commonStyles,
    colors,
} from '../importing-tokens';

const ChartsForm = ({ label, data, fullSprintData, activeButton }) => {
    const { datasets, labels } = data;
    const [aiInsight, setAiInsight] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    let topPerformer = '';
    let averageScore = '';
    const isTeamView = activeButton === STRINGS.BUTTON_STATE_TEAM;

    useEffect(() => {
        if (isTeamView) {
            setAiInsight('AI insights for teams are not yet available.');
            return;
        }

        const fetchInsight = async () => {
            if (!fullSprintData || fullSprintData.length === 0) {
                setAiInsight('No data available to generate insight.');
                return;
            }

            setIsLoading(true);
            setAiInsight('');

            try {
                const insight = await geminiApiClient.generateInsight(fullSprintData, label);
                setAiInsight(insight);
            } catch (error) {
                console.error("Failed to get AI insight:", error);
                setAiInsight('Could not load insight. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchInsight();
    }, [fullSprintData, label, isTeamView]);

    if (!isTeamView && datasets && datasets.length > 0 && datasets[0].data && datasets[0].data.length > 0) {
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
                {!isTeamView && (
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
                                subtitle={isLoading ? <ActivityIndicator color={colors.primary} /> : aiInsight}
                        />
                    </View>
                )}
            </View>
    );
};

export default ChartsForm;