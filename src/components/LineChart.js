import React from 'react';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { colors, layout, spacing, borders } from '../importing-tokens';

const screenWidth = Dimensions.get('window').width;

const Chart = ({ data }) => {
    const chartWidth = screenWidth * 0.9;

    return (
        <LineChart
            data={data}
            width={chartWidth}
            height={layout.height.chart}
            yAxisLabel=""
            yAxisSuffix=""
            yAxisInterval={1}
            fromZero={true}
            chartConfig={{
                backgroundColor: colors.primary,
                backgroundGradientFrom: colors.primary,
                backgroundGradientTo: colors.secondary,
                decimalPlaces: 0,
                color: colors.chartColor,
                labelColor: colors.chartColor,
                style: {
                    borderRadius: layout.borderRadius.xl,
                },
                propsForDots: {
                    r: spacing.xs.toString(),
                    strokeWidth: borders.width.base.toString(),
                    stroke: colors.secondary,
                },
            }}
            bezier
            style={{
                margin: spacing.xs,
                borderRadius: borders.radius.md,
            }}
        />
    );
};

export default Chart;
