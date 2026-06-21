import { ReactElement, ReactNode } from 'react';
import clsx from 'clsx';
import { AText, Box, Label } from '@alf/uikit';
import { getInputVariant } from '@alf/uikit/helpers';
import { Amount } from '@namespace/common/src/common/Amount';
import FormFieldError from '../FormFieldError';

import styles from './index.module.css';

type ClassNames = {
  className?: string;
  hintClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
  hintErrorClassName?: string;
  [key: string]: string | undefined;
};

type ControlProps = {
  children?: ReactNode;
  hint?: string;
  showHintPermanently?: boolean;
  error?: string | ReactElement;
  warning?: string | ReactElement;
  onClick?: () => void;
  label?: string | ReactElement;
  postInputLabel?: string;
  id?: string;
  withTooltip?: boolean;
  noErrorMsg?: boolean;
  classNames?: ClassNames;
  displayCurrencyConvertation?: boolean;
  formAmount?: number;
  currency?: string;
  'data-role'?: string;
  variant?: string;
  [key: string]: unknown;
};

const Control = ({
  children,
  hint,
  showHintPermanently,
  error,
  warning,
  onClick = () => {},
  label = '',
  postInputLabel,
  id = '',
  withTooltip,
  noErrorMsg,
  classNames: {
    className = '',
    hintClassName = '',
    labelClassName = '',
    wrapperClassName = '',
    hintErrorClassName = ''
  } = {},
  displayCurrencyConvertation,
  formAmount,
  currency,
  'data-role': dataRole,
  variant
}: ControlProps) => {
  const { isCompact } = getInputVariant(variant);

  return (
    <Box
      className={clsx(styles.wrapper, wrapperClassName, {
        [styles.authWrapper]: isCompact
      })}
      onClick={onClick}
    >
      <Box
        data-role={dataRole && `${dataRole}-control`}
        direction="column"
        className={`
      ${styles.controlContainer} 
      ${className}
    `}
      >
        {label && !postInputLabel && !isCompact && (
          <Label
            htmlFor={id}
            className={clsx([styles.label, labelClassName])}
            data-role={dataRole && `${dataRole}-label`}
          >
            {label}
          </Label>
        )}
        {children}
        {displayCurrencyConvertation && formAmount && formAmount > 0 && (
          <Box top="s">
            <Amount
              additionalFormatting={true}
              amount={`${formAmount} ${currency}`}
              noFormattedAmount={formAmount}
              displayOnlyConvertedAmount={true}
              convertedAmountColor="input_label_txt"
            />
          </Box>
        )}
        {(showHintPermanently || (!error && !warning)) && hint && (
          <AText
            data-role="control-hint-message"
            size="s"
            color="input_help_txt"
            className={clsx([styles.inputHint, hintClassName])}
          >
            {hint}
          </AText>
        )}
        {error && !noErrorMsg && (
          <FormFieldError
            data-role={`control-error-message-${dataRole || id}`}
            withTooltip={withTooltip}
            className={clsx(hintErrorClassName, {
              [styles.inputTooltipError]: withTooltip,
              [styles.inputAuthHintError]: isCompact && !withTooltip,
              [styles.inputHintError]: !isCompact && !withTooltip
            })}
          >
            {error}
          </FormFieldError>
        )}
        {!error && warning && !noErrorMsg && (
          // Reusing FieldError component for warning message
          <FormFieldError
            data-role={`control-warning-message-${dataRole || id}`}
            withTooltip={withTooltip}
            warning={true}
            className={clsx(hintErrorClassName, {
              [styles.inputTooltipError]: withTooltip,
              [styles.inputAuthHintError]: isCompact && !withTooltip,
              [styles.inputHintError]: !isCompact && !withTooltip
            })}
          >
            {warning}
          </FormFieldError>
        )}
      </Box>
    </Box>
  );
};

export default Control;
