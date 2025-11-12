import React, { useCallback, useMemo } from 'react';
import { Text, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { LinearGradient } from 'expo-linear-gradient';
import PropTypes from 'prop-types';
import { colors, layout, borders } from '../../design';

const screenWidth = Dimensions.get('window').width;

const DeviationChart = ({
    data,
    labels,
    positiveColor = colors.positive || '#2ecc71',
    negativeColor = colors.negative || '#e74c3c',
}) => {
    if (!data || data.length === 0 || !labels || labels.length === 0) {
        return null;
    }

    const chartWidth = screenWidth * 0.95;
    const chartHeight = layout.height.chart;

    const createTopLabel = useCallback((value) => () => (
        <Text
            style={{
                color: colors.chartColor(),
                fontSize: 10,
                fontWeight: '600',
            }}
        >
            {value.toFixed(1)}h
        </Text>
    ), []);

    const barData = useMemo(() => 
        data.map((value, index) => ({
            value: Math.abs(value),
            label: labels[index] || '',
            frontColor: value >= 0 ? positiveColor : negativeColor,
            topLabelComponent: createTopLabel(value),
        })),
        [data, labels, positiveColor, negativeColor, createTopLabel]
    );

    const gradientStyle = useMemo(() => ({
        borderRadius: borders.radius.md,
        paddingTop: 15,
        paddingBottom: 5,
        paddingHorizontal: 5,
    }), [borders.radius.md]);

    const xAxisLabelStyle = useMemo(() => ({
        color: colors.chartColor(),
        fontSize: 9,
        fontWeight: '500',
    }), []);

    return (
        <LinearGradient
            colors={[colors.primary, colors.secondary]}
            style={gradientStyle}
        >
            <BarChart
                data={barData}
                width={chartWidth - 40}
                height={chartHeight - 60}
                barWidth={28}
                barBorderRadius={4}
                spacing={14}
                hideRules={false}
                rulesType="solid"
                rulesColor={colors.chartColor(0.1)}
                rulesThickness={1}
                xAxisThickness={1}
                yAxisThickness={0}
                xAxisColor={colors.chartColor(0.3)}
                hideYAxisText={true}
                noOfSections={4}
                maxValue={Math.max(...data.map(Math.abs)) * 1.4}
                isAnimated={false}
                xAxisLabelTextStyle={xAxisLabelStyle}
                rotateLabel={true}
                labelsExtraHeight={20}
            />
        </LinearGradient>
    );
};

DeviationChart.propTypes = {
    data: PropTypes.arrayOf(PropTypes.number).isRequired,
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    positiveColor: PropTypes.string,
    negativeColor: PropTypes.string,
};

export default DeviationChart;
