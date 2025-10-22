import * as Yup from 'yup';
import { CONSTANTS } from '../ui/design';

/**
 * Login validation schema
 */
export const loginValidationSchema = Yup.object().shape({
    [CONSTANTS.FIELD_EMAIL]: Yup.string()
        .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
        .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_PASSWORD]: Yup.string()
        .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
        .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
});

/**
 * Forgot password - email step validation schema
 */
export const emailValidationSchema = Yup.object().shape({
    [CONSTANTS.FIELD_EMAIL]: Yup.string()
        .email(CONSTANTS.INVALID_EMAIL_MESSAGE)
        .required(CONSTANTS.EMAIL_REQUIRED_MESSAGE),
});

/**
 * Forgot password - reset step validation schema
 */
export const resetValidationSchema = Yup.object().shape({
    [CONSTANTS.FIELD_CODE]: Yup.string()
        .required(CONSTANTS.CODE_REQUIRED_MESSAGE)
        .length(6, CONSTANTS.CODE_LENGTH_MESSAGE),
    [CONSTANTS.FIELD_NEW_PASSWORD]: Yup.string()
        .min(8, CONSTANTS.PASSWORD_MIN_LENGTH_MESSAGE)
        .required(CONSTANTS.PASSWORD_REQUIRED_MESSAGE),
    [CONSTANTS.FIELD_CONFIRM_PASSWORD]: Yup.string()
        .oneOf([Yup.ref(CONSTANTS.FIELD_NEW_PASSWORD), null], CONSTANTS.CONFIRM_PASSWORD_MATCH_MESSAGE)
        .required(CONSTANTS.CONFIRM_PASSWORD_REQUIRED_MESSAGE),
});
