type FormError = {
  key: string;
  error: string;
  message: string;
};

type SetFormErrorsParams = {
  errors?: FormError[];
  setError: (name: string, required: string, error: string) => void;
  inputsFieldsMap?: Record<string, string>;
};

const setFormErrors = ({
  errors,
  setError,
  inputsFieldsMap = {}
}: SetFormErrorsParams) => {
  if (errors) {
    for (const item of errors) {
      if (item.error) {
        setError(
          inputsFieldsMap[item.key] || item.key,
          'required',
          item.message
        );
      }
    }
  }
};

export default setFormErrors;
