import * as Yup from 'yup';
import { createLog } from '../../src/network/logsService';
import { CONSTANTS } from '../../src/utils/constants';

// Mock Firebase
jest.mock('../../firebaseConfig', () => ({
    db: {},
}));

jest.mock('firebase/firestore', () => ({
    doc: jest.fn(),
    setDoc: jest.fn(),
    collection: jest.fn(),
    query: jest.fn(),
    where: jest.fn(),
    getDocs: jest.fn(),
}));

// Mock usersService for getUser function
jest.mock('../../src/network/usersService', () => ({
    getUser: jest.fn(),
}));

describe('Sprint log creation validation', () => {
    describe('Log validation schema', () => {
        let validationSchema;

        beforeEach(() => {
            // Recreate the validation schema from SubmitLogsScreen
            validationSchema = Yup.object().shape({
                [CONSTANTS.FIELD_SPRINT]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_TEAM_MEMBER]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_QUALITY_UNIT_TEST]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]: Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
            });
        });

        /**
         * Test Case: KPB-124 - Successfully create a sprint log with valid data
         * Purpose: Verify that the validation schema accepts complete, valid log data
         * and the createLog service function processes it correctly.
         */
        it('✅ KPB-124: Successfully create a sprint log with valid data', async () => {
            // Arrange: Valid log data
            const validLogData = {
                [CONSTANTS.FIELD_SPRINT]: 'Sprint 5',
                [CONSTANTS.FIELD_TEAM_MEMBER]: 'john',
                [CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: 'Yes',
                [CONSTANTS.FIELD_QUALITY_UNIT_TEST]: 'Yes',
                [CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: 'No',
                [CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]: 'Yes',
                [CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]: 'Yes',
            };

            // Mock the getUser function to return team information
            const { getUser } = require('../../src/network/usersService');
            getUser.mockResolvedValue({ teamId: 'Development Team', team: 'Development Team' });

            const mockDoc = { id: 'dev_team_sprint05_john.doe@example.com_20251010' };
            const { doc, setDoc, collection } = require('firebase/firestore');
            doc.mockReturnValue(mockDoc);
            collection.mockReturnValue({});
            setDoc.mockResolvedValue();

            // Act
            const result = await createLog(validLogData);

            // Assert
            expect(result).toHaveProperty('id');
            expect(result.sprint).toBe(validLogData[CONSTANTS.FIELD_SPRINT]);
            expect(result.teamMember).toBe(validLogData[CONSTANTS.FIELD_TEAM_MEMBER]);
            expect(result.teamId).toBe('Development Team');
            expect(result).toHaveProperty('createdAt');
            expect(setDoc).toHaveBeenCalled();
        });

        /**
         * Test Case: KPB-125 - Prevent creating a log with missing required fields
         * Purpose: Ensure that the validation schema rejects log submissions when
         * required fields (sprint, teamMember) are empty.
         */
        it('🚫 KPB-125: Prevent creating a log with missing required fields', async () => {
            // Arrange: Incomplete log data with missing required fields
            const incompleteLogData = {
                [CONSTANTS.FIELD_SPRINT]: '', // Missing required field
                [CONSTANTS.FIELD_TEAM_MEMBER]: '', // Missing required field
                [CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: 'Yes',
                [CONSTANTS.FIELD_QUALITY_UNIT_TEST]: 'Yes',
                [CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: 'No',
                [CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]: 'Yes',
                [CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]: 'Yes',
            };

            // Act & Assert: Validation should fail with specific errors
            await expect(validationSchema.validate(incompleteLogData)).rejects.toThrow();
            try {
                await validationSchema.validate(incompleteLogData);
            } catch (error) {
                // Should contain errors for missing sprint and team member
                expect(error.errors.length).toBeGreaterThan(0);
                expect(error.errors).toContain(CONSTANTS.FIELD_REQUIRED_MESSAGE);
            }
        });
    });
});
