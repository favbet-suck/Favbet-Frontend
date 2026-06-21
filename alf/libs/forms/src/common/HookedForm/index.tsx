import { useCallback } from 'react';
import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form';
import { isEmpty } from 'lodash-es';

export type CustomFormMethods<TFieldValues extends FieldValues = FieldValues> =
  UseFormReturn<TFieldValues> & {
    errors: UseFormReturn<TFieldValues>['formState']['errors'];
  };

type HookedFormProps<TFieldValues extends FieldValues = FieldValues> = {
  children: React.ReactNode;
  formMethods: CustomFormMethods<TFieldValues>;
  onSubmit?: (
    fields: TFieldValues,
    formMethods: CustomFormMethods<TFieldValues>
  ) => void;
  className?: string;
  isNoValidate?: boolean;
  autoComplete?: string;
};

const HookedForm = <TFieldValues extends FieldValues = FieldValues>({
  children,
  formMethods,
  onSubmit = () => {},
  className = '',
  isNoValidate = false,
  autoComplete,
  ...rest
}: HookedFormProps<TFieldValues>) => {
  const { handleSubmit, errors } = formMethods;

  const submit = useCallback(
    (fields: TFieldValues) => {
      if (isEmpty(errors)) {
        onSubmit(fields, formMethods);
      }
    },
    [onSubmit, formMethods, errors]
  );

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={handleSubmit(submit)}
        className={className}
        noValidate={isNoValidate}
        autoComplete={autoComplete}
        {...rest}
      >
        {children}
      </form>
    </FormProvider>
  );
};

export default HookedForm;
