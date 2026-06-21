import { useCallback, useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { Box, Button, Input, InputSize, InputType } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import Control from '../../common/Control';
import getFormError from '../../utils/getFormError';

import styles from './index.module.css';

type VerificationFieldProps = {
  name: string;
  label?: string;
  hint?: string;
  classNames?: {
    buttonClassName?: string;
    [key: string]: string | undefined;
  };
  inputType?: InputType;
  'data-role'?: string;
  placeholder?: string;
  buttonText?: string;
  onVerifyClick?: () => void;
  isDisplayVerificationButton?: boolean;
  isClearErrorsOnChange?: boolean;
  disabled?: boolean;
  buttonProps?: Partial<React.ComponentProps<typeof Button>>;
  inputSize?: InputSize;
  rules?: object;
};

export const VerificationField = ({
  name,
  label = '',
  hint = '',
  classNames = {},
  inputType = 'text',
  'data-role': dataRole = '',
  placeholder = '',
  buttonText = '',
  onVerifyClick,
  isDisplayVerificationButton,
  isClearErrorsOnChange,
  disabled,
  buttonProps,
  inputSize,
  rules
}: VerificationFieldProps) => {
  const { t } = useI18n();
  const methods = useFormContext();
  const {
    clearErrors,
    watch,
    formState: { errors }
  } = methods;
  const fieldValue = watch(name);

  const errorText = getFormError(name, errors, t);

  useEffect(() => {
    if (isClearErrorsOnChange) {
      clearErrors(name);
    }
  }, [clearErrors, isClearErrorsOnChange, fieldValue, name]);

  const handleBlur = useCallback(
    (fn?: (e: React.FocusEvent<HTMLInputElement>) => void) =>
      (e: React.FocusEvent<HTMLInputElement>) => {
        const validValue = e.target.value.trim();

        e.target.value = validValue;
        fn?.(e);
      },
    []
  );

  const { buttonClassName = '' } = classNames;

  return (
    <Control
      classNames={classNames}
      hint={hint}
      id={name}
      label={t(label)}
      data-role={dataRole}
      error={errorText ?? undefined}
    >
      <Box align="center">
        <Controller
          rules={rules}
          name={name}
          render={({
            field: {
              /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
              ref,
              onBlur,
              ...field
            }
          }) => (
            <Input
              disabled={disabled}
              intent={errorText ? 'error' : undefined}
              id={name}
              data-role={dataRole && `${dataRole}-input`}
              type={inputType}
              placeholder={t(placeholder)}
              onBlur={handleBlur(onBlur)}
              {...(inputSize ? { size: inputSize } : {})}
              {...field}
            />
          )}
        />
        {isDisplayVerificationButton && (
          <Button
            onClick={onVerifyClick}
            intent="primary"
            actionType="color1"
            size="l"
            className={clsx([styles.button, buttonClassName])}
            data-role={`${dataRole}-btn`}
            {...buttonProps}
          >
            {t(buttonText)}
          </Button>
        )}
      </Box>
    </Control>
  );
};
