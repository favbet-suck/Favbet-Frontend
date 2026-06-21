import { useRef } from 'react';
import clsx from 'clsx';
import { AText, BorderBottom, Box, Input, InputType } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type AmountInputProps = {
  handleAmountChange?: (value: boolean) => void;
  inputType: InputType;
  min?: number;
  max?: number;
  step: number;
  placeholder: string;
  disabled?: boolean;
  inputClassName?: string;
  errorText?: string;
  iconsColor?: string;
  classNames?: {
    buttonClassName?: string;
    wrapperClassName?: string;
    fontClassName?: string;
  };
  isMinusDisabled?: boolean;
  isPlusDisabled?: boolean;
  disableBorder?: boolean;
  showCurrencySuffix?: boolean;
  disableHold?: boolean;
  disableValidationBorder?: boolean;
  currency?: string;
  value?: string;
  intent?: string;
  [key: string]: unknown;
};

const HOLD_INTERVAL = 240;

export const AmountInputWithButtons = ({
  handleAmountChange = () => {},
  inputType,
  min,
  max,
  step,
  placeholder,
  disabled,
  inputClassName,
  errorText,
  iconsColor = 'input_border_focus_1',
  classNames = {},
  // Disable buttons if reach min/max amount
  isMinusDisabled = false,
  isPlusDisabled = false,
  disableBorder = false,
  showCurrencySuffix = false,
  disableHold = true,
  disableValidationBorder = true,
  currency,
  value,
  intent = '',
  ...props
}: AmountInputProps) => {
  const {
    buttonClassName = '',
    wrapperClassName = '',
    fontClassName = ''
  } = classNames;

  // Hold handlers to increment/decrement amount automatically while user is holding the button
  const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopHold = () => {
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  };

  const startHold = (increment: boolean) => {
    if (
      disabled ||
      (increment && isPlusDisabled) ||
      (!increment && isMinusDisabled)
    ) {
      return;
    }

    handleAmountChange(increment);

    holdIntervalRef.current = setInterval(() => {
      handleAmountChange(increment);
    }, HOLD_INTERVAL);
  };

  const onClickHandler = (increment: boolean) => () => {
    if (
      !disableHold ||
      (increment && isPlusDisabled) ||
      (!increment && isMinusDisabled)
    ) {
      return;
    }

    handleAmountChange(increment);
  };

  return (
    <Box
      className={clsx([
        styles.wrap,
        !disableValidationBorder && styles[intent],
        wrapperClassName
      ])}
    >
      <Box
        align="center"
        justify="center"
        onClick={onClickHandler(false)}
        onMouseDown={disableHold ? undefined : () => startHold(false)}
        onMouseUp={disableHold ? undefined : stopHold}
        onMouseLeave={disableHold ? undefined : stopHold}
        className={clsx([
          styles.button,
          styles.right,
          buttonClassName,
          isMinusDisabled && styles.buttonDisabled
        ])}
      >
        <Icon color={iconsColor} name="icons/general/minus" size="m" />
      </Box>
      <Box flex="1">
        <Input
          type={inputType}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          disabled={disabled}
          size="m"
          className={clsx([
            styles.amountInput,
            !disableValidationBorder && styles[intent],
            inputClassName
          ])}
          wrapperClassName={styles.inputWrapper}
          align="center"
          intent="ghost"
          value={value}
          {...props}
        />
        {showCurrencySuffix && (
          <Box className={styles.inputFakeValueWrapper}>
            <AText className={clsx([styles.inputFakeValue, fontClassName])}>
              {value || placeholder}
            </AText>
            <AText className={styles.suffix}>{currency}</AText>
          </Box>
        )}
      </Box>
      <Box
        align="center"
        justify="center"
        onClick={onClickHandler(true)}
        onMouseDown={disableHold ? undefined : () => startHold(true)}
        onMouseUp={disableHold ? undefined : stopHold}
        onMouseLeave={disableHold ? undefined : stopHold}
        className={clsx([
          styles.button,
          styles.left,
          buttonClassName,
          isPlusDisabled && styles.buttonDisabled
        ])}
      >
        <Icon color={iconsColor} name="icons/general/plus" size="m" />
      </Box>
      {disableBorder || (
        <BorderBottom
          className={clsx([
            styles.bottomBorder,
            errorText && styles.errorBorder
          ])}
        />
      )}
    </Box>
  );
};
