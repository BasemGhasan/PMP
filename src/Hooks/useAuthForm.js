import { useFormik } from 'formik';

const useAuthForm = ({
  onSubmit,
  initialValues,
  validationSchema,
}) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });
  return formik;
};

export default useAuthForm;