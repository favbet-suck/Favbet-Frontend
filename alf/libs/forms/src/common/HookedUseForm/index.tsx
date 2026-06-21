import { useCallback } from 'react';
import {
  FieldValues,
  FormProvider,
  useForm,
  UseFormProps,
  UseFormReturn
} from 'react-hook-form';
import { isEmpty } from 'lodash-es';

type HookedUseFormProps<TFieldValues extends FieldValues = FieldValues> = {
  children: React.ReactNode;
  config?: UseFormProps<TFieldValues>;
  onSubmit?: (
    fields: TFieldValues,
    methods: UseFormReturn<TFieldValues>
  ) => void;
  className?: string;
  isNoValidate?: boolean;
  autoComplete?: string;
};

const HookedUseForm = <TFieldValues extends FieldValues = FieldValues>({
  children,
  config = {},
  onSubmit = () => {},
  className = '',
  isNoValidate = false,
  autoComplete,
  ...rest
}: HookedUseFormProps<TFieldValues>) => {
  const methods = useForm<TFieldValues>(config);
  const {
    handleSubmit,
    formState: { errors }
  } = methods;
  const errorsNotPersist = isEmpty(errors);
  const submit = useCallback(
    (fields: TFieldValues) => errorsNotPersist && onSubmit(fields, methods),
    [onSubmit, methods, errorsNotPersist]
  );

  return (
    <FormProvider {...methods}>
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

export default HookedUseForm;
