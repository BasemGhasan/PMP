import React from 'react';
import { ScrollView, View, Image } from 'react-native';
import { CustomInput, CustomDropdown, Header, CustomLink, CustomOverlay } from './';
import {
    screenStyles,
    commonPatterns,
    STRINGS,
    componentStyles,
    commonStyles,
    layout,
    colors,
    chartsPlaceholder
} from '../importing-tokens';

const ChartsForm = ({ label }) => {

    return (
            <View style={screenStyles.chartContainer}>
                <Header
                    title={label}
                    style={screenStyles.ChartHeader}
                />
                <View style={screenStyles.placeholdingChartContainer}>
                    <Image
                        source={chartsPlaceholder}
                        style={screenStyles.placeholdingChart}
                    />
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