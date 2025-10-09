import * as Yup from 'yup';
import { createUser, isEmailInUse } from '../../src/network/usersService';
import { CONSTANTS } from '../../src/utils/constants';

// Mock Firebase
jest.mock('../../firebaseConfig', () => ({
    db: {},
}));

jest.mock('firebase/firestore', () => ({
    doc: jest.fn(),
    setDoc: jest.fn(),
    collection: jest.fn(),
    getDocs: jest.fn(),
    query: jest.fn(),
    where: jest.fn(),
}));

// Mock bcrypt
jest.mock('bcryptjs', () => ({
    genSalt: jest.fn(() => Promise.resolve('salt')),
    hash: jest.fn(() => Promise.resolve('hashedPassword')),
}));

describe('User creation validation', () => {
    describe('Form validation schema', () => {
        let validationSchema;

        beforeEach(() => {
            // Recreate the validation schema from CreateUserScreen
            validationSchema = Yup.object().shape({
                [CONSTANTS.FIELD_FULL_NAME]: Yup.string().required(CONSTANTS.FULL_NAME_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_EMAIL]: Yup.string().email(CONSTANTS.INVALID_EMAIL_MESSAGE).required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_ROLE]: Yup.string().required(CONSTANTS.ROLE_REQUIRED_MESSAGE),
                [CONSTANTS.FIELD_TEAM]: Yup.string().when(CONSTANTS.FIELD_ROLE, {
                    is: (role) => role !== CONSTANTS.ROLE_ADMIN,
                    then: (schema) =>
                        schema.required(CONSTANTS.TEAM_REQUIRED_MESSAGE),
                    otherwise: (schema) => schema.notRequired(),
                }),
                [CONSTANTS.FIELD_PASSWORD]: Yup.string().min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE).required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
            });
        });

        /**
         * Test Case KPB-116: Successfully create a user with valid data
         * Purpose: Verify that the validation schema accepts valid user data without errors.
         */
        it('✅ Successfully validates user with valid data', async () => {
            // Arrange: Valid user data
            const validUserData = {
                [CONSTANTS.FIELD_FULL_NAME]: 'John Doe',
                [CONSTANTS.FIELD_EMAIL]: 'john.doe@example.com',
                [CONSTANTS.FIELD_ROLE]: CONSTANTS.ROLE_TEAM_MEMBER,
                [CONSTANTS.FIELD_TEAM]: 'Development Team',
                [CONSTANTS.FIELD_PASSWORD]: 'password123',
            };

            // Act & Assert: Validation should pass without throwing
            await expect(validationSchema.validate(validUserData)).resolves.toEqual(validUserData);
        });

        /**
         * Test Case KPB-117: Prevent creating a user with missing required fields
         * Purpose: Ensure that the validation schema rejects submissions when required fields are empty
         */
        it('🚫 Rejects user with missing required fields', async () => {
            // Arrange: Incomplete user data
            const incompleteUserData = {
                [CONSTANTS.FIELD_FULL_NAME]: '', // Missing
                [CONSTANTS.FIELD_EMAIL]: 'john.doe@example.com',
                [CONSTANTS.FIELD_ROLE]: '', // Missing
                [CONSTANTS.FIELD_TEAM]: 'Development Team', 
                [CONSTANTS.FIELD_PASSWORD]: 'password123',
            };

            // Act & Assert: Validation should fail with at least one error
            await expect(validationSchema.validate(incompleteUserData)).rejects.toThrow();
            try {
                await validationSchema.validate(incompleteUserData);
            } catch (error) {
                // Yup validates fields and returns the first error encountered
                expect(error.errors.length).toBeGreaterThan(0);
                // Since both fullName and role are empty, we expect at least one validation error
                expect(error.errors.some(error =>
                    error === CONSTANTS.FULL_NAME_REQUIRED_MESSAGE ||
                    error === CONSTANTS.ROLE_REQUIRED_MESSAGE
                )).toBe(true);
            }
        });

        /**
         * Test Case KPB-123: Prevent creating a user with invalid email format
         * Purpose: Validate that the email field accepts only properly formatted email addresses,
         * preventing invalid contact information from being stored in the system.
         */
        it('🚫 Rejects user with invalid email format', async () => {
            // Arrange: User data with invalid email
            const invalidEmailUserData = {
                [CONSTANTS.FIELD_FULL_NAME]: 'John Doe',
                [CONSTANTS.FIELD_EMAIL]: 'invalid-email-format', // Invalid
                [CONSTANTS.FIELD_ROLE]: CONSTANTS.ROLE_TEAM_MEMBER,
                [CONSTANTS.FIELD_TEAM]: 'Development Team',
                [CONSTANTS.FIELD_PASSWORD]: 'password123',
            };

            // Act & Assert: Validation should fail with email error
            await expect(validationSchema.validate(invalidEmailUserData)).rejects.toThrow();
            try {
                await validationSchema.validate(invalidEmailUserData);
            } catch (error) {
                expect(error.errors).toContain(CONSTANTS.INVALID_EMAIL_MESSAGE);
            }
        });

        it('🚫 Rejects user with password too short', async () => {
            // Arrange: User data with short password
            const shortPasswordUserData = {
                [CONSTANTS.FIELD_FULL_NAME]: 'John Doe',
                [CONSTANTS.FIELD_EMAIL]: 'john.doe@example.com',
                [CONSTANTS.FIELD_ROLE]: CONSTANTS.ROLE_TEAM_MEMBER,
                [CONSTANTS.FIELD_TEAM]: 'Development Team',
                [CONSTANTS.FIELD_PASSWORD]: '123', // Too short
            };

            // Act & Assert: Validation should fail with password error
            await expect(validationSchema.validate(shortPasswordUserData)).rejects.toThrow();
            try {
                await validationSchema.validate(shortPasswordUserData);
            } catch (error) {
                expect(error.errors).toContain(CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE);
            }
        });
    });

    describe('User service functions', () => {
        beforeEach(() => {
            jest.clearAllMocks();
        });

        it('🚫 Detects duplicate email', async () => {
            // Arrange
            const email = 'john.doe@example.com';
            const mockQuerySnapshot = {
                empty: false,
                docs: [{ id: 'existing-user-id' }]
            };

            const { query, where, collection, getDocs } = require('firebase/firestore');
            query.mockReturnValue({});
            where.mockReturnValue({});
            collection.mockReturnValue({});
            getDocs.mockResolvedValue(mockQuerySnapshot);

            // Act
            const result = await isEmailInUse(email);

            // Assert
            expect(result).toBe(true);
        });
    });
});