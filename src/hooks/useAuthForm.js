import { useFormik } from 'formik';

const useAuthForm = ({
  onSubmit,
  initialValues,
  validationSchema,
  enableReinitialize = false,
}) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
    enableReinitialize,
  });
  return formik;
};

export default useAuthForm;