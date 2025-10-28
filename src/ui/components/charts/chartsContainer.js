import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '../../../store/slices/authSlice';
import useAuthForm from '../../../hooks/useAuthForm';
import useMemberOptions from '../../../hooks/useMemberOptions';
import { CONSTANTS } from '../../design';
import ChartsScreen from '../../features/dashboard/chartsScreen';
import { createChartsValidationSchema } from '../../../validations';

export default function ChartsContainer() {
    // State, refs, variables
    const user = useSelector(selectUser);
    const [activeButton, setActiveButton] = useState(CONSTANTS.BUTTON_STATE_MEMBER);
    const initializedRef = useRef(false);
    const memberOptions = useMemberOptions({ includeSelf: false });

    // Custom functions
    const handleSubmit = useCallback((values) => {
        // Handle form submission for charts
    }, []);

    const formik = useAuthForm({
        initialValues: {
            [CONSTANTS.FIELD_TEAM_MEMBER]: '',
        },
        validationSchema: createChartsValidationSchema(user?.role),
        onSubmit: handleSubmit,
    });

    // useEffect - side effects
    useEffect(() => {
        if (!user) return;
        
        if (user?.role === CONSTANTS.ROLE_TEAM_MEMBER) {
            if (formik.values[CONSTANTS.FIELD_TEAM_MEMBER] !== user?.uid) {
                formik.setFieldValue(CONSTANTS.FIELD_TEAM_MEMBER, user?.uid);
                initializedRef.current = true;
            }
        } else if (activeButton === CONSTANTS.BUTTON_STATE_MEMBER) {
            if (!initializedRef.current || formik.values[CONSTANTS.FIELD_TEAM_MEMBER] === '') {
                formik.setFieldValue(CONSTANTS.FIELD_TEAM_MEMBER, '');
                initializedRef.current = true;
            }
        }
    }, [user?.role, user?.uid, activeButton]);

    // Render
    return (
    <ChartsScreen
      formik={formik}
      memberOptions={memberOptions}
      activeButton={activeButton}
      setActiveButton={setActiveButton}
      user={user}
    />
  );
}
