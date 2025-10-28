import * as Yup from 'yup';
import { CONSTANTS } from '../ui/design';

/**
 * Factory function to create user validation schema with team manager check
 * @param {Array} users - Array of existing users for validation
 * @returns {Yup.ObjectSchema} - Validation schema
 */
export const createUserValidationSchema = (users) => Yup.object().shape({
    [CONSTANTS.FIELD_FULL_NAME]: Yup.string().required(CONSTANTS.FULL_NAME_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_USER_ID]: Yup.string()
        .required(CONSTANTS.ID_REQUIRED_MESSAGE)
        .length(6, CONSTANTS.ID_LENGTH_MESSAGE),
    [CONSTANTS.FIELD_EMAIL]: Yup.string()
        .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
        .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_ROLE]: Yup.string().required(CONSTANTS.ROLE_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_TEAM]: Yup.string().when(CONSTANTS.FIELD_ROLE, {
        is: (role) => role !== CONSTANTS.ROLE_ADMIN,
        then: (schema) =>
            schema.required(CONSTANTS.TEAM_REQUIRED_MESSAGE).test(
                'is-team-managed',
                CONSTANTS.TEAM_HAS_MANAGER_MESSAGE,
                function (value) {
                    const { role } = this.parent;
                    if (role !== CONSTANTS.ROLE_MANAGER) {
                        return true;
                    }
                    const teamHasManager = users.some(
                        (user) => user.team === value && user.role === CONSTANTS.ROLE_MANAGER
                    );
                    return !teamHasManager;
                }
            ),
        otherwise: (schema) => schema.notRequired(),
    }),
    [CONSTANTS.FIELD_PASSWORD]: Yup.string()
        .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
        .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
});

/**
 * Factory function to create edit user validation schema
 * @param {Array} users - Array of existing users for validation
 * @param {string} currentUserId - ID of user being edited
 * @returns {Yup.ObjectSchema} - Validation schema
 */
export const editUserValidationSchema = (users, currentUserId) => Yup.object().shape({
    [CONSTANTS.FIELD_FULL_NAME]: Yup.string().required(CONSTANTS.FULL_NAME_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_USER_ID]: Yup.string()
        .required(CONSTANTS.ID_REQUIRED_MESSAGE)
        .length(6, CONSTANTS.ID_LENGTH_MESSAGE),
    [CONSTANTS.FIELD_EMAIL]: Yup.string()
        .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
        .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_ROLE]: Yup.string().required(CONSTANTS.ROLE_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_TEAM]: Yup.string().when(CONSTANTS.FIELD_ROLE, {
        is: (role) => role !== CONSTANTS.ROLE_ADMIN,
        then: (schema) =>
            schema.required(CONSTANTS.TEAM_REQUIRED_MESSAGE).test(
                'is-team-managed',
                CONSTANTS.TEAM_HAS_MANAGER_MESSAGE,
                function (value) {
                    const { role } = this.parent;
                    if (role !== CONSTANTS.ROLE_MANAGER) {
                        return true;
                    }
                    const teamHasManager = users.some(
                        (u) =>
                            u.id !== currentUserId &&
                            u.team === value &&
                            u.role === CONSTANTS.ROLE_MANAGER
                    );
                    return !teamHasManager;
                }
            ),
        otherwise: (schema) => schema.notRequired(),
    }),
    [CONSTANTS.FIELD_PASSWORD]: Yup.string().min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE),
});

/**
 * Edit profile validation schema with dynamic password validation
 */
export const editProfileValidationSchema = Yup.lazy(values => {
    const { currentPassword, newPassword, confirmPassword } = values;
    const passwordFieldsFilled =
        currentPassword?.length > 0 || newPassword?.length > 0 || confirmPassword?.length > 0;

    return Yup.object().shape({
        [CONSTANTS.FIELD_FULL_NAME]: Yup.string().required(CONSTANTS.FULL_NAME_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_EMAIL]: Yup.string()
            .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
            .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
        [CONSTANTS.FIELD_CURRENT_PASSWORD]: passwordFieldsFilled
            ? Yup.string()
                .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
                .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE)
            : Yup.string(),
        [CONSTANTS.FIELD_NEW_PASSWORD]: passwordFieldsFilled
            ? Yup.string()
                .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
                .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE)
            : Yup.string(),
        [CONSTANTS.FIELD_CONFIRM_PASSWORD]: passwordFieldsFilled
            ? Yup.string()
                .oneOf([Yup.ref(CONSTANTS.FIELD_NEW_PASSWORD), null], CONSTANTS.CONFIRM_PASSWORD_MATCH_MESSAGE)
                .required(CONSTANTS.CONFIRM_PASSWORD_REQUIRED_MESSAGE)
            : Yup.string(),
    });
});
