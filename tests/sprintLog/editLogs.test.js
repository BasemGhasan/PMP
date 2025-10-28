import * as Yup from 'yup';
import { updateLog } from '../../src/network/logsService';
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
    deleteDoc: jest.fn(),
}));

// Mock usersService for getUser function
jest.mock('../../src/network/usersService', () => ({
    getUser: jest.fn(),
}));

describe('Sprint log editing validation', () => {
    describe('Log editing validation schema', () => {
        let validationSchema;

        beforeEach(() => {
            // Recreate the validation schema from EditLogsScreen
            validationSchema = Yup.object().shape({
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
         * Test Case: KPB-128 - Successfully edit a log with valid updates
         * Purpose: Verify that valid log updates are processed correctly through the updateLog service.
         */
        it('✅ KPB-128: Successfully edit a log with valid updates', async () => {
            // Arrange: Valid updated log data
            const updatedLogData = {
                sprint: 'Sprint 5', // Required for updateLog function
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

            const existingLogId = 'dev_team_sprint05_john.doe@example.com_20251010';
            const currentUser = {
                id: 'admin-user-id',
                role: CONSTANTS.ROLE_ADMIN,
            };

            // Mock the getUser function to return team information
            const { getUser } = require('../../src/network/usersService');
            getUser.mockResolvedValue({ teamId: 'Development Team', team: 'Development Team' });

            const mockDoc = { id: existingLogId };
            const { doc, setDoc, collection } = require('firebase/firestore');
            doc.mockReturnValue(mockDoc);
            collection.mockReturnValue({});
            setDoc.mockResolvedValue();

            // Act
            const result = await updateLog(updatedLogData, existingLogId, currentUser);

            // Assert
            expect(result).toHaveProperty('id');
            expect(result.teamMember).toBe(updatedLogData[CONSTANTS.FIELD_TEAM_MEMBER]);
            expect(result.submittedBy).toBe(currentUser.id);
            expect(result.submitterRole).toBe(currentUser.role);
            expect(result).toHaveProperty('createdAt');
            expect(result.teamId).toBe('Development Team');
            expect(setDoc).toHaveBeenCalled();
        });

        /**
         * Test Case: KPB-129 - Prevent editing a log with invalid data
         * Purpose: Ensure that log updates with missing required fields are rejected
         * by the validation schema, preventing incomplete or invalid data from being saved.
         */
        it('🚫 KPB-129: Prevent editing a log with invalid data', async () => {
            // Arrange: Invalid log data with missing required fields
            const invalidLogData = {
                [CONSTANTS.FIELD_TEAM_MEMBER]: '', // Missing required field
                [CONSTANTS.FIELD_COMPLIANCE_PR_CREATION]: '', // Missing required field
                [CONSTANTS.FIELD_COMPLIANCE_PR_NOTIFICATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_CREATION]: 'Yes',
                [CONSTANTS.FIELD_COMPLIANCE_TICKET_DAY_END_UPDATE]: 'Yes',
                [CONSTANTS.FIELD_QUALITY_UNIT_TEST]: 'Yes',
                [CONSTANTS.FIELD_QUALITY_FREE_FORM_CODE_SMELLS]: 'No',
                [CONSTANTS.FIELD_ENGAGEMENT_PARTICIPATION]: 'Yes',
                [CONSTANTS.FIELD_ENGAGEMENT_COLLABORATION]: 'Yes',
            };

            // Act & Assert: Validation should fail with specific errors
            await expect(validationSchema.validate(invalidLogData)).rejects.toThrow();
            try {
                await validationSchema.validate(invalidLogData);
            } catch (error) {
                // Should contain errors for missing required fields
                expect(error.errors.length).toBeGreaterThan(0);
                expect(error.errors).toContain(CONSTANTS.FIELD_REQUIRED_MESSAGE);
            }
        });
    });
});
