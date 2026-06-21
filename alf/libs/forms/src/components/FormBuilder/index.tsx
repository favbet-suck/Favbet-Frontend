import { useCallback, useMemo, useState } from 'react';
import { FieldValues, UseFormProps, UseFormReturn } from 'react-hook-form';
import { isEmpty } from 'lodash-es';
import { FormValidationMap } from '@alf/validators';
import HookedForm, { CustomFormMethods } from '../../common/HookedForm';
import HookedUseForm from '../../common/HookedUseForm';
import { DEFAULT_FORM_CONFIG } from '../../constants';
import addGlobalErrorComponent from '../../utils/addGlobalErrorComponent';
import FormComponents from './buildComponents';

import styles from './index.module.css';

type FormBuilderProps = {
  components?: {
    type: string;
  }[];
  componentsMap?: Record<string, React.ComponentType<unknown>>;
  validationMap?: FormValidationMap;
  formConfig?: UseFormProps;
  onSubmit?: (
    fields: FieldValues,
    methods: UseFormReturn
  ) => void | Promise<void>;
  formMethods?: CustomFormMethods;
  'data-role'?: string;
  formProps?: Record<string, unknown>;
  children?: React.ReactNode;
  wrapperClassName?: string;
  isNoValidate?: boolean;
  hideButton?: boolean;
  autoComplete?: string;
  placeErrorAfterSubmit?: boolean;
  clearOnlyGlobalError?: boolean;
  [key: string]: unknown;
};

const FormBuilder = ({
  components = [],
  componentsMap = {},
  validationMap = {}, // todo check if this prop need
  formConfig = {},
  onSubmit = () => {},
  formMethods,
  'data-role': dataRole = '',
  formProps = {},
  children,
  wrapperClassName = '',
  isNoValidate = false,
  hideButton,
  autoComplete = 'off',
  placeErrorAfterSubmit = false,
  clearOnlyGlobalError = false,
  ...rest
}: FormBuilderProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitButton = useCallback(
    async (fields: FieldValues, methods: UseFormReturn) => {
      setIsLoading(true);
      await onSubmit(fields, methods);
      setIsLoading(false);
    },
    [onSubmit]
  );

  const newComponents = useMemo(
    () =>
      addGlobalErrorComponent(components, {
        placeErrorAfterSubmit,
        clearOnlyGlobalError
      }),
    [components, placeErrorAfterSubmit, clearOnlyGlobalError]
  );

  const isJSXComponents = !components.length;
  const optionalChildren = isJSXComponents ? undefined : children;
  const commonHookedFormProps = {
    ['data-role']: dataRole, // eslint-disable-line no-useless-computed-key
    onSubmit: onSubmitButton,
    className: `${wrapperClassName} ${hideButton ? styles.hideButton : ''}`,
    isNoValidate,
    autoComplete,
    rest
  };

  const commonFormComponents = {
    components: newComponents,
    isJSXComponents,
    childrenComponents: isJSXComponents && children,
    componentsMap,
    validationMap
  };

  if (!isEmpty(formMethods)) {
    return (
      <HookedForm {...commonHookedFormProps} formMethods={formMethods}>
        {FormComponents({
          ...commonFormComponents,
          formProps: { isLoading, ...formProps }
        })}

        {optionalChildren}
      </HookedForm>
    );
  }

  return (
    <HookedUseForm
      {...commonHookedFormProps}
      config={{ ...DEFAULT_FORM_CONFIG, ...formConfig }}
    >
      {FormComponents({
        ...commonFormComponents,
        formProps: { ...formProps, isLoading: formProps.isLoading || isLoading }
      })}

      {optionalChildren}
    </HookedUseForm>
  );
};

export default FormBuilder;
