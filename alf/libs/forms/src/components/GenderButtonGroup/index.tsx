import { useCallback, useEffect } from 'react';
import { RegisterOptions, useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { Box, Button, ButtonSize } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import Control from '../../common/Control';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import getFormError from '../../utils/getFormError';

import styles from './index.module.css';

type GenderElement = {
  label: string;
  value: string | number;
  disabled?: boolean;
  iconName: string;
  [key: string]: unknown;
};

type ClassNames = {
  wrapperClassName?: string;
  buttonClassName?: string;
  buttonsContainer?: string;
};

type GenderButtonGroupProps = {
  name: string;
  label?: string;
  hint?: string;
  elements?: GenderElement[];
  rules?: RegisterOptions;
  classNames?: ClassNames;
  isOnChangeValidation?: boolean;
  size?: ButtonSize;
  disabled?: boolean;
  'data-role'?: string;
  controlClickExecution?: (callback: () => void) => void;
};

const GenderButtonGroup = ({
  name,
  label = '',
  hint,
  elements = [],
  rules = {},
  classNames = {},
  isOnChangeValidation = false,
  size = 'l',
  disabled: isFieldDisabled = false,
  'data-role': dataRole,
  controlClickExecution
}: GenderButtonGroupProps) => {
  const { wrapperClassName = '', buttonClassName = '' } = classNames;
  const { t } = useI18n();
  const methods = useFormContext();
  const {
    register,
    formState: { errors },
    setValue,
    watch
  } = methods;
  const chosenValue = watch(name);

  useOnChangeValidate({ name, isOnChangeValidation });

  useEffect(() => {
    register(name, { ...rules });
  }, [register]);

  const handleClick = useCallback(
    (value: string | number) => () => setValue(name, value),
    [name, setValue]
  );

  const handleControlClick = useCallback(
    (value: string | number) => () =>
      controlClickExecution?.(handleClick(value)),
    [controlClickExecution, handleClick]
  );

  const handleButtonClick = useCallback(
    (value: string | number) => {
      return controlClickExecution
        ? handleControlClick(value)
        : handleClick(value);
    },
    [controlClickExecution, handleClick, handleControlClick]
  );

  return (
    <Control
      error={getFormError(name, errors, t) ?? undefined}
      hint={hint}
      data-role={dataRole}
      label={t(label)}
      classNames={{
        ...classNames,
        wrapperClassName
      }}
    >
      <Box align="center" className={classNames.buttonsContainer}>
        {elements.map(
          ({
            label: buttonLabel,
            value,
            disabled = false,
            iconName,
            ...rest
          }) => {
            return (
              <Button
                data-role={dataRole ? `${dataRole}-${value}` : ''}
                intent="secondary"
                actionType="color3"
                size={size}
                key={`${name}-${value}`}
                disabled={disabled ?? isFieldDisabled}
                fullWidth={true}
                iconLeft={<Icon name={iconName} />}
                className={clsx([
                  styles.button,
                  buttonClassName,
                  value !== chosenValue && styles.active
                ])}
                onClick={handleButtonClick(value)}
                {...rest}
              >
                {t(buttonLabel)}
              </Button>
            );
          }
        )}
      </Box>
    </Control>
  );
};

export default GenderButtonGroup;
