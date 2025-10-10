import React from 'react';
import { render } from '@testing-library/react-native';
import ChartsForm from '../../src/ui/components/forms/chartsForm';
import { CONSTANTS } from '../../src/utils/constants';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
    setItem: jest.fn(),
    getItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
}));

// Mock the useChartInsights hook
const mockUseChartInsights = jest.fn();
jest.mock('../../src/hooks/useChartInsights', () => mockUseChartInsights);

// Mock the chart components
jest.mock('../../src/ui/components/charts/lineChart', () => {
    const { Text } = require('react-native');
    return ({ data }) => <Text testID="line-chart">Chart with data</Text>;
});

jest.mock('../../src/ui/components/primitives/customCard', () => {
    const { View, Text } = require('react-native');
    return ({ title, subtitle, testID }) => (
        <View testID={testID}>
            <Text>{title}</Text>
            <Text testID={`${testID}-subtitle`}>{subtitle}</Text>
        </View>
    );
});

jest.mock('../../src/ui/components/navigation/header', () => {
    const { Text } = require('react-native');
    return ({ title }) => <Text>{title}</Text>;
});

describe('Empty log data handling', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    /**
     * Test Case: KPB-133 & KPB-135 - Handle no logs when viewing summaries and charts
     * Purpose: Verify that when a user selects a team member or team with no log data,
     * the app displays both "No Data Available." and "No data available to generate insights."
     * messages clearly instead of showing empty charts or crashing.
     */
    it('🟢 KPB-133 & KPB-135: Handle no logs when viewing summaries and charts', () => {
        // Arrange: Mock empty chart data
        const emptyChartData = {
            labels: [],
            datasets: [{ data: [] }]
        };

        // Mock the insights hook to return the no data message
        mockUseChartInsights.mockReturnValue({
            complianceInsight: CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE,
            qualityInsight: CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE,
            engagementInsight: CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE,
            isComplianceInsightLoading: false,
            isQualityInsightLoading: false,
            isEngagementInsightLoading: false,
        });

        // Act: Render the ChartsForm with empty data
        const { getByText, queryByTestId } = render(
            <ChartsForm
                label="Overall Compliance"
                data={emptyChartData}
                activeButton={CONSTANTS.BUTTON_STATE_MEMBER}
                aiInsight={CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE}
                isInsightLoading={false}
                onRefreshInsight={jest.fn()}
            />
        );

        // Assert: Verify the "No Data Available" message is displayed
        expect(getByText(CONSTANTS.NO_CHARTS_DATA_AVAILABLE)).toBeTruthy();
        
        // Assert: Verify the chart is not rendered
        expect(queryByTestId('line-chart')).toBeNull();
        
        // Assert: Verify the no insights message is displayed
        expect(getByText(CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE)).toBeTruthy();
    });


    /**
     * Test Case: Ensure data is displayed when available
     * Purpose: Verify that when chart data is available, the chart is rendered
     * and error messages are not shown.
     */
    it('✅ Ensure data is displayed when available', () => {
        // Arrange: Mock chart data with actual values
        const chartDataWithValues = {
            labels: ['Sprint 1', 'Sprint 2', 'Sprint 3'],
            datasets: [{ data: [85, 90, 88] }]
        };

        // Mock the insights hook to return actual insights
        mockUseChartInsights.mockReturnValue({
            complianceInsight: 'Compliance scores show consistent improvement over the last three sprints.',
            qualityInsight: 'Quality metrics indicate good code standards are being maintained.',
            engagementInsight: 'Team engagement remains high with active participation.',
            isComplianceInsightLoading: false,
            isQualityInsightLoading: false,
            isEngagementInsightLoading: false,
        });

        // Act: Render the ChartsForm with actual data
        const { queryByText, getByTestId } = render(
            <ChartsForm
                label="Overall Compliance"
                data={chartDataWithValues}
                activeButton={CONSTANTS.BUTTON_STATE_MEMBER}
                aiInsight="Compliance scores show consistent improvement over the last three sprints."
                isInsightLoading={false}
                onRefreshInsight={jest.fn()}
            />
        );

        // Assert: Verify the "No Data Available" message is NOT displayed
        expect(queryByText(CONSTANTS.NO_CHARTS_DATA_AVAILABLE)).toBeNull();
        
        // Assert: Verify the chart IS rendered
        expect(getByTestId('line-chart')).toBeTruthy();
        
        // Assert: Verify the no insights message is NOT displayed
        expect(queryByText(CONSTANTS.NO_INSIGHTS_DATA_AVAILABLE)).toBeNull();
    });
});
