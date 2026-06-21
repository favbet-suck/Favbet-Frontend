import { useCallback, useMemo } from 'react';
import {
  ErrorOption,
  FieldPath,
  FieldValues,
  PathValue,
  SetValueConfig,
  useForm,
  UseFormProps
} from 'react-hook-form';
import { isUndefined } from 'lodash-es';
import { DEFAULT_FORM_CONFIG } from '../../constants';

const useFormMethods = <TFieldValues extends FieldValues>(
  config: UseFormProps<TFieldValues> = {}
) => {
  const { setError, setValue, clearErrors, ...methods } = useForm<TFieldValues>(
    {
      ...DEFAULT_FORM_CONFIG,
      ...config
    }
  );

  const handleClearErrors = useCallback(
    (...args: Parameters<typeof clearErrors>) => {
      clearErrors(...args);
    },
    [clearErrors]
  );

  const handleSetError = useCallback(
    (field: FieldPath<TFieldValues>, type?: string, message?: string) => {
      const isOptionsPassed = !isUndefined(type) || !isUndefined(message);

      if (isOptionsPassed) {
        const options: ErrorOption = { type, message };
        setError(field, options);
      }
    },
    [setError]
  );

  const handleSetValue = useCallback(
    <TPath extends FieldPath<TFieldValues>>(
      field: TPath,
      value: PathValue<TFieldValues, TPath>,
      params: SetValueConfig = {}
    ) => {
      const options = { ...params };
      options.shouldDirty ??= true;
      setValue(field, value, options);
    },
    [setValue]
  );

  return useMemo(
    () => ({
      ...methods,
      setError: handleSetError,
      setValue: handleSetValue,
      clearErrors: handleClearErrors
    }),
    [methods, handleSetError, handleSetValue, handleClearErrors]
  );
};

export default useFormMethods;
