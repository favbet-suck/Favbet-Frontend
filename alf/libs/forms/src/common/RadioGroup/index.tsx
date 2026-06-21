import { useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { Box, BoxDirectionOptions, Radio } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import getFormError from '../../utils/getFormError';
import Control from '../Control';

import styles from './index.module.css';

type Element = {
  label?: React.ReactNode;
  value: string;
  disabled?: boolean;
} & Record<string, unknown>;

type ClassNames = {
  wrapperClassName?: string;
  groupLabelClassName?: string;
  groupClassName?: string;
  labelClassName?: string;
  activeLabelClassName?: string;
  labelTextClassName?: string;
  activeLabelTextClassName?: string;
  radioClassName?: string;
};

type RadioGroupProps = {
  name: string;
  label?: string;
  hint?: string;
  elements: Element[];
  rules?: Record<string, unknown>;
  classNames?: ClassNames;
  isOnChangeValidation?: boolean;
  customError?: string;
  formProps?: {
    dynamicValues?: Record<string, unknown>;
  };
  direction?: BoxDirectionOptions;
  disabled?: boolean;
  gap?: string;
  size?: 's' | 'm';
  wrap?: boolean;
  'data-role'?: string;
};

const RadioGroup = ({
  name,
  label = '',
  hint,
  elements = [],
  rules = {},
  classNames = {},
  isOnChangeValidation = false,
  customError = '',
  formProps = {},
  direction = 'row',
  disabled: isFieldDisabled,
  gap = 'm',
  size,
  wrap = false,
  'data-role': dataRole
}: RadioGroupProps) => {
  const {
    wrapperClassName = '',
    groupLabelClassName = '',
    groupClassName = '',
    labelClassName = '',
    activeLabelClassName = '',
    labelTextClassName = '',
    activeLabelTextClassName = '',
    radioClassName,
    ...fieldClassNames
  } = classNames;
  const { t } = useI18n();
  const methods = useFormContext();
  const {
    register,
    formState: { errors },
    getValues
  } = methods;
  const { [name]: currentValue } = getValues();
  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const { dynamicValues = {} } = formProps;

  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });
  useOnChangeValidate({ name, isOnChangeValidation });

  return (
    <Control
      error={getFormError(name, errors, t) || t(errorMessage)}
      onClick={customErrorHandler}
      hint={hint}
      label={t(label)}
      classNames={{
        ...classNames,
        wrapperClassName,
        labelClassName: groupLabelClassName
      }}
    >
      <Box
        align={direction === 'row' ? 'center' : 'start'}
        direction={direction}
        wrap={wrap}
        className={`${styles[direction]} ${groupClassName}`}
      >
        {elements.map(({ label: radioLabel, value, disabled, ...rest }) => {
          const {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            ref,
            ...registerProps
          } = register(name, { ...rules });

          return (
            <Radio
              size={size}
              key={`radio-${value}`}
              label={
                typeof radioLabel === 'string' ? t(radioLabel) : radioLabel
              }
              value={value}
              disabled={disabled ?? isFieldDisabled}
              isActive={currentValue === value}
              classNames={{
                wrapperClassName: clsx([
                  styles.radio,
                  labelClassName,
                  styles[`gap_${gap}`]
                ]),
                activeLabelClassName,
                labelTextClassName,
                activeLabelTextClassName,
                radioClassName
              }}
              data-role={`${dataRole}-${value}`}
              {...registerProps}
              {...rest}
              {...fieldClassNames} // TODO: Does this really have to be right here, not in classNames object?
              name={name}
            />
          );
        })}
      </Box>
    </Control>
  );
};

export default RadioGroup;
