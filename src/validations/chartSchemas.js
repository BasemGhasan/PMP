import * as Yup from 'yup';
import { CONSTANTS } from '../ui/design';

/**
 * Factory function to create charts validation schema based on user role
 * @param {string} userRole - Role of the current user
 * @returns {Yup.ObjectSchema} - Validation schema
 */
export const createChartsValidationSchema = (userRole) => Yup.object().shape({
    [CONSTANTS.FIELD_TEAM_MEMBER]: userRole === CONSTANTS.ROLE_TEAM_MEMBER 
        ? Yup.string() 
        : Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE),
});
