import { useFormik } from 'formik';
import * as Yup from 'yup';
import { STRINGS } from '../text/strings';

const useLoginForm = ({ onSubmit }) => {
  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email(STRINGS.INVALID_EMAIL_MESSAGE)
      .required(STRINGS.EMAIL_REQUIRED_MESSAGE),
    password: Yup.string()
      .min(8, STRINGS.PASSWORD_MIN_LENGTH_MESSAGE)
      .required(STRINGS.PASSWORD_REQUIRED_MESSAGE),
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema,
    onSubmit,
  });

  return formik;
};

export default useLoginForm;
