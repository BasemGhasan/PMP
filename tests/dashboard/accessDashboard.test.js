import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import ChartsScreen from '../../src/ui/features/dashboard/chartsScreen';
import { CONSTANTS } from '../../src/utils/constants';

// Mock the child components with Text elements
const MockCustomAppbar = () => <Text>CustomAppbar</Text>;
const MockCustomDropdown = ({ label }) => <Text>{label}</Text>;
const MockCustomButton = ({ title }) => <Text>{title}</Text>;
const MockChartsForm = ({ label }) => <Text>{label}</Text>;

// Mock hooks and components
jest.mock('../../src/ui/components/navigation/customAppbar', () => jest.fn());
jest.mock('../../src/ui/components/forms/customDropdown', () => jest.fn());
jest.mock('../../src/ui/components/forms/customButton', () => jest.fn());
jest.mock('../../src/ui/components/forms/chartsForm', () => jest.fn());
jest.mock('../../src/hooks/useChartData', () => jest.fn(() => ({
    complianceData: [],
    qualityData: [],
    engagementData: [],
    fullSprintData: [],
    sprintsWithMissingLogs: [],
})));
jest.mock('../../src/utils/localStorage', () => ({
    getCachedInsight: jest.fn(() => Promise.resolve(null)),
    setCachedInsight: jest.fn(() => Promise.resolve()),
}));
jest.mock('../../src/network/aiService/gemini', () => ({
    generateInsight: jest.fn(() => Promise.resolve('Mock insight')),
}));

// Mock Redux hooks
const mockUseSelector = jest.fn();
const mockUseDispatch = jest.fn(() => jest.fn());

jest.mock('react-redux', () => ({
    useSelector: (selector) => mockUseSelector(selector),
    useDispatch: () => mockUseDispatch(),
    Provider: ({ children }) => children,
}));

describe('Access Dashboard Successfully Based on Role', () => {
    const mockFormik = {
        values: { [CONSTANTS.FIELD_TEAM_MEMBER]: '' },
        setFieldValue: jest.fn(),
        errors: {},
        touched: {},
    };
    const memberOptions = [{ label: 'Member 1', value: '1' }];
    let activeButton = CONSTANTS.BUTTON_STATE_MEMBER;
    const setActiveButton = jest.fn((value) => { activeButton = value; });

    beforeEach(() => {
        // Setup mocks before each test
        const CustomAppbar = require('../../src/ui/components/navigation/customAppbar');
        const CustomDropdown = require('../../src/ui/components/forms/customDropdown');
        const CustomButton = require('../../src/ui/components/forms/customButton');
        const ChartsForm = require('../../src/ui/components/forms/chartsForm');
        
        CustomAppbar.mockImplementation(MockCustomAppbar);
        CustomDropdown.mockImplementation(MockCustomDropdown);
        CustomButton.mockImplementation(MockCustomButton);
        ChartsForm.mockImplementation(MockChartsForm);
        
        // Reset selector mock
        mockUseSelector.mockClear();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('Admin - should see Member and Team tabs', () => {
        // Given: User is logged in as Admin
        mockUseSelector.mockReturnValue({ role: CONSTANTS.ROLE_ADMIN });
        
        // When: User navigates to Charts Dashboard
        const { getByText } = render(
            <ChartsScreen
                formik={mockFormik}
                memberOptions={memberOptions}
                activeButton={activeButton}
                setActiveButton={setActiveButton}
            />
        );

        // Then: Admin sees Member and Team tabs
        expect(getByText(CONSTANTS.MEMBER_TITLE)).toBeTruthy();
        expect(getByText(CONSTANTS.TEAM_TITLE)).toBeTruthy();
    });

    it('Manager - should see select member dropdown but no tabs', () => {
        // Given: User is logged in as Manager
        mockUseSelector.mockReturnValue({ role: CONSTANTS.ROLE_MANAGER });
        
        // When: User navigates to Charts Dashboard
        const { getByText, queryByText } = render(
            <ChartsScreen
                formik={mockFormik}
                memberOptions={memberOptions}
                activeButton={activeButton}
                setActiveButton={setActiveButton}
            />
        );

        // Then: Manager sees dropdown but not the tabs
        expect(getByText(CONSTANTS.MEMBER_DROPDOWN_TITLE)).toBeTruthy();
        expect(queryByText(CONSTANTS.MEMBER_TITLE)).toBeNull();
        expect(queryByText(CONSTANTS.TEAM_TITLE)).toBeNull();
    });

    it('Team Member (Employee) - should see neither tabs nor dropdown', () => {
        // Given: User is logged in as Team Member
        mockUseSelector.mockReturnValue({ role: CONSTANTS.ROLE_TEAM_MEMBER });
        
        // When: User navigates to Charts Dashboard
        const { queryByText } = render(
            <ChartsScreen
                formik={mockFormik}
                memberOptions={memberOptions}
                activeButton={activeButton}
                setActiveButton={setActiveButton}
            />
        );

        // Then: Team member sees neither tabs nor dropdown
        expect(queryByText(CONSTANTS.MEMBER_TITLE)).toBeNull();
        expect(queryByText(CONSTANTS.TEAM_TITLE)).toBeNull();
        expect(queryByText(CONSTANTS.MEMBER_DROPDOWN_TITLE)).toBeNull();
    });
});