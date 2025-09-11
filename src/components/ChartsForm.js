import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import Header from './Header';
import LineChart from './LineChart';
import {
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles,
    layout,
    colors,
} from '../importing-tokens';

const ChartsForm = ({ label, data }) => {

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
                <View style={commonStyles.flexRowSpaceBetween}>
                    <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.PREFORMANCE_STATUS}
                            titleStyle={commonStyles.subtitle}
                        />
                    </View>
                    <View style={[commonStyles.card, screenStyles.logsPercentage]}>
                        <Header
                            style={commonPatterns.transparentSection}
                            title={STRINGS.AVG_STATUS}
                            titleStyle={commonStyles.subtitle}
                        />
                    </View>
                </View>
            </View>
    );
};

export default ChartsForm;