import React, { useState, useEffect, useRef } from 'react';
import * as Yup from "yup";
import { useAuth } from '../../features/authentication/context/useAuth';
import useAuthForm from '../../../hooks/useAuthForm';
import useMemberOptions from '../../../hooks/useMemberOptions'; 
import { CONSTANTS } from '../../design';
import ChartsScreen from '../../features/dashboard/chartsScreen';

export default function ChartsContainer() {
  const { user } = useAuth();
  const [activeButton, setActiveButton] = useState(CONSTANTS.BUTTON_STATE_MEMBER);
  const initializedRef = useRef(false);
  
  // Use the new custom hook to get member options
  const memberOptions = useMemberOptions({includeSelf: false }); 

  const validationSchema = Yup.object().shape({
    // Only require selection if the dropdown is visible
    [CONSTANTS.FIELD_TEAM_MEMBER]: user?.role !== CONSTANTS.ROLE_TEAM_MEMBER 
      ? Yup.string().required(CONSTANTS.FIELD_REQUIRED_MESSAGE)
      : Yup.string(),
  });

  const formik = useAuthForm({
    initialValues: {
      [CONSTANTS.FIELD_TEAM_MEMBER]: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // Handle form submission for charts, e.g., fetching chart data
      console.log(CONSTANTS.FETCHING_CHART_DATA_LOG, values[CONSTANTS.FIELD_TEAM_MEMBER]);
    },
  });
  
  // Set the dropdown value based on user role - only once on mount and when activeButton or user role changes
  useEffect(() => {
    if (!user) return;
    
    if (user.role === CONSTANTS.ROLE_TEAM_MEMBER) {
      if (formik.values[CONSTANTS.FIELD_TEAM_MEMBER] !== user.uid) {
        formik.setFieldValue(CONSTANTS.FIELD_TEAM_MEMBER, user.uid);
        initializedRef.current = true;
      }
    } else if (activeButton === CONSTANTS.BUTTON_STATE_MEMBER) {
      // Only reset if switching back to member view
      if (!initializedRef.current || formik.values[CONSTANTS.FIELD_TEAM_MEMBER] === '') {
        formik.setFieldValue(CONSTANTS.FIELD_TEAM_MEMBER, '');
        initializedRef.current = true;
      }
    }
  }, [user?.role, user?.uid, activeButton]); // Remove setFieldValue from dependencies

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
