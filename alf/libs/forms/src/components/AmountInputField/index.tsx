import { useCallback, useEffect, useMemo } from 'react';
import { Controller, RegisterOptions, useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { identity, noop } from 'lodash-es';
import { AText, Box, Input } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES } from '@namespace/payments-sw/src/constants';
import {
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw/src/store';
import Control from '../../common/Control';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useHandleDependsOnFieldChange from '../../hooks/useHandleDependsOnFieldChange';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import { formatAmount } from '../../utils/formatAmount';
import formatInputToInteger from '../../utils/formatInputToInteger';
import getFormError from '../../utils/getFormError';
import { AmountInputWithButtons } from './components/AmountInputWithButtons';
import AutoAmountComponent from './components/AutoAmount';
import { makeHandleChange } from './utils/makeHandleChange';

import styles from './index.module.css';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

type AutoAmountProps = React.ComponentProps<typeof AutoAmountComponent>;

type ClassNames = {
  containerClassName?: string;
  autoAmountClassName?: string;
  wrapperClassName?: string;
  currencyWrapperClassName?: string;
  inputClassName?: string;
  controlClassName?: string;
  buttonClassName?: string;
  hintClassName?: string;
  currencyClassName?: string;
  labelClassName?: string;
};

type AmountWithButtonsClassNames = {
  buttonClassName?: string;
  wrapperClassName?: string;
  fontClassName?: string;
};

interface AmountInputFieldProps {
  name: string;
  label?: string;
  labelValues?: string[];
  placeholder?: string;
  hint?: string;
  showHintPermanently?: boolean;
  classNames?: ClassNames;
  amountWithButtonsClassNames?: AmountWithButtonsClassNames;
  rules?: RegisterOptions;
  disabled?: boolean;
  inputType?: 'text' | 'number' | 'tel' | 'hidden';
  allowClean?: boolean;
  step?: number;
  min?: number;
  max?: number;
  warn?: (value: unknown) => void;
  currency?: string;
  autoAmount?: number[];
  isOnChangeValidation?: boolean;
  customError?: string;
  keepError?: boolean;
  formProps?: {
    dynamicValues?: {
      [key: string]: unknown;
    };
  };
  disableChangeValueByScroll?: boolean;
  taxComponent?: React.ReactNode;
  currencyComponent?: React.ComponentType<{
    name?: string;
  }> | null;
  currencyProps?: {
    name?: string;
  };
  displayCurrencyConvertation?: boolean;
  withButtons?: boolean;
  changeAmountStep?: number;
  setAmountValue?: (value: number) => void;
  analyticAction?: string;
  truncateAfterAmount?: number;
  dependsOnField?: string;
  onlyIntegers?: boolean;
  withCents?: boolean;
  buttonsHandleAmountChange?: (value: boolean) => void;
  buttonsDecreaseDisabled?: boolean;
  buttonsIncreaseDisabled?: boolean;
  handleBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  customHandleChange?: (value: unknown) => unknown;
  'data-role'?: string;
  formatRules?: {
    allowNull?: boolean;
    [key: string]: unknown;
  };
  inputMode?: string;
  autoAmountProps?: Partial<AutoAmountProps>;
  [key: string]: unknown;
}

const AmountInputField = ({
  name,
  label = '',
  labelValues = [],
  placeholder = '',
  hint,
  showHintPermanently,
  classNames = {},
  amountWithButtonsClassNames = {},
  rules = {},
  disabled = false,
  inputType = 'number',
  allowClean,
  step = 0.01,
  min = 0,
  max,
  warn,
  currency = '',
  autoAmount = [],
  isOnChangeValidation = false,
  customError = '',
  keepError,
  formProps = {},
  disableChangeValueByScroll = false,
  taxComponent = null,
  currencyComponent = null,
  currencyProps = {},
  hideCurrency = false,
  displayCurrencyConvertation = false,
  withButtons = false,
  changeAmountStep = 100,
  setAmountValue = () => {},
  analyticAction,
  truncateAfterAmount,
  dependsOnField = '',
  onlyIntegers,
  withCents,
  buttonsHandleAmountChange,
  buttonsDecreaseDisabled,
  buttonsIncreaseDisabled,
  handleBlur: handleCustomBlur = noop,
  customHandleChange = identity,
  'data-role': dataRole,
  formatRules = {},
  inputMode,
  autoAmountProps: autoAmountPropsProp,
  ...props
}: AmountInputFieldProps) => {
  const { t, c } = useI18n();
  const { isDisplayCurrencySymbol = false } = useOtherSettings();

  const currencySymbol = useMemo(
    () =>
      isDisplayCurrencySymbol ? c.formatCurrencySymbol(currency) : currency,
    [c, currency, isDisplayCurrencySymbol]
  );
  useHandleDependsOnFieldChange(dependsOnField, name);
  const {
    containerClassName = '',
    autoAmountClassName = '',
    wrapperClassName = '',
    currencyWrapperClassName = '',
    inputClassName = '',
    controlClassName = '',
    buttonClassName = '',
    hintClassName = '',
    currencyClassName = '',
    labelClassName = ''
  } = classNames;
  const methods = useFormContext();
  const {
    control,
    formState: { errors },
    watch,
    setValue,
    trigger
  } = methods;
  const { errorMessage, customErrorHandler } = useCustomError(
    customError,
    keepError
  );
  const errorText = getFormError(name, errors, t) || t(errorMessage) || '';
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { payments = {}, hasCurrencyConvertation = false } =
    useOtherSettings() as {
      payments: Record<string, boolean>;
      hasCurrencyConvertation?: boolean;
    };
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const isWithdrawal = activePaymentType === PAYMENT_TYPES.WITHDRAW;
  const isCentsAllowed =
    (isWithdrawal && isWithdrawalWithCentsAllowed) || withCents;
  const inputPattern = isCentsAllowed ? '[0-9]+([\\.,][0-9]+)?' : '[0-9]*';
  const disabledScrollProps = disableChangeValueByScroll
    ? {
        inputMode: (isCentsAllowed ? 'decimal' : 'numeric') as
          | 'decimal'
          | 'numeric',
        pattern: inputPattern
      }
    : {};

  const autoAmountProps =
    autoAmountPropsProp ||
    (withButtons
      ? {
          buttonSize: 'm',
          intent: 'primary',
          actionType: 'color2',
          amountBreed: 'R'
        }
      : {});

  const { dynamicValues = {} } = formProps;
  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });
  const watchedValue = watch(name);
  const formAmount = Number(watchedValue);
  const isNegativeAmount = Math.sign(formAmount) < 0;
  const isOnchangeValidationEnabled = isOnChangeValidation && !isNegativeAmount;
  const logAmplitude = useLogAmplitude();

  const warningText = warn?.(watchedValue);

  useOnChangeValidate({
    name,
    isOnChangeValidation: isOnchangeValidationEnabled
  });

  const setAmount = async (value: number) => {
    if (analyticAction) {
      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_CLICK_PREDEFINED_AMOUNT,
        attributes: {
          amount: value - Math.abs(formAmount)
        }
      });
    }
    setValue(name, value);
    await trigger(name);
  };

  useEffect(() => {
    setAmountValue(formAmount);
  }, [setAmountValue, formAmount]);

  useEffect(() => {
    if (isNegativeAmount) {
      setValue(name, Math.abs(formAmount));
    }
  }, [formAmount, setValue, name, isNegativeAmount]);

  const handleAmountChange = useCallback(
    (increment: boolean) => {
      setAmount(
        increment
          ? formAmount + changeAmountStep
          : Math.max(0, formAmount - changeAmountStep)
      );
    },
    [changeAmountStep, formAmount, setAmount]
  );

  const Currency = () => (
    <Box
      data-testid="currency"
      className={currencyWrapperClassName}
      component="span"
      direction="column"
      justify="start"
      padding={label ? 'l 0 0 0' : 's 0 0 0'}
      margin={label ? '0' : 'xs 0 0 0'}
    >
      <AText
        color="po_txt_color_1"
        breed="B"
        className={clsx([styles.currency, currencyClassName])}
        size="m"
      >
        {currencySymbol}
      </AText>
    </Box>
  );

  const CurrencyComponent = currencyComponent || Currency;
  const shouldShowCurrencyComponent =
    (currencySymbol || currencyComponent) && !hideCurrency;

  return (
    <Box className={containerClassName} direction="column">
      <Box className={wrapperClassName} direction="row">
        <Control
          error={errorText}
          warning={!errorText && warningText ? String(warningText) : undefined}
          onClick={customErrorHandler}
          hint={hint}
          showHintPermanently={showHintPermanently}
          label={t(label, labelValues)}
          classNames={{
            className: controlClassName,
            hintClassName,
            labelClassName
          }}
          displayCurrencyConvertation={
            displayCurrencyConvertation && hasCurrencyConvertation
          }
          formAmount={formAmount}
          currency={currencySymbol}
          data-role={dataRole}
        >
          <Controller
            control={control}
            name={name}
            rules={rules}
            render={({
              field: {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                ref,
                onChange,
                onBlur,
                ...field
              }
            }) => {
              const handleChange = makeHandleChange({
                truncateAfterAmount,
                formatAmount,
                formatRules: {
                  allowNull: isCentsAllowed,
                  ...formatRules
                },
                onlyIntegers,
                formatInputToInteger,
                onChange,
                customHandleChange
              });

              const handleFieldBlur = (
                e: React.FocusEvent<HTMLInputElement>
              ) => {
                if (analyticAction && formAmount > 0) {
                  logAmplitude({
                    actionName: analyticAction,
                    attributes: {
                      amount: formAmount
                    }
                  });
                }
                handleCustomBlur(e);
                onBlur();
              };

              const effectiveHandleAmountChange =
                typeof buttonsHandleAmountChange === 'function'
                  ? buttonsHandleAmountChange
                  : handleAmountChange;

              let intent = null;

              if (errorText) {
                intent = 'error';
              } else if (warningText) {
                intent = 'warning';
              }
              return withButtons ? (
                <AmountInputWithButtons
                  handleAmountChange={effectiveHandleAmountChange}
                  onChange={handleChange}
                  min={min}
                  max={max}
                  step={step}
                  placeholder={t(placeholder)}
                  disabled={disabled}
                  inputClassName={inputClassName}
                  errorText={errorText.toString()}
                  data-role="amount-input-field"
                  inputMode={inputMode}
                  inputType={inputType}
                  currency={currency}
                  classNames={amountWithButtonsClassNames}
                  isMinusDisabled={buttonsDecreaseDisabled}
                  isPlusDisabled={buttonsIncreaseDisabled}
                  intent={intent ?? undefined}
                  {...disabledScrollProps}
                  {...props}
                  {...field}
                  onBlur={handleFieldBlur}
                />
              ) : (
                <Input
                  data-role="amount-input-field"
                  onChange={handleChange}
                  type={inputType}
                  min={min}
                  max={max}
                  step={step}
                  placeholder={t(placeholder)}
                  disabled={disabled}
                  className={clsx([inputClassName, styles.hideArrows])}
                  intent={errorText ? 'error' : undefined}
                  clearable={allowClean}
                  {...disabledScrollProps}
                  {...props}
                  {...field}
                  onBlur={handleFieldBlur}
                />
              );
            }}
          />
        </Control>
        {shouldShowCurrencyComponent && (
          <CurrencyComponent name={name} {...currencyProps} />
        )}
      </Box>
      {taxComponent}
      {autoAmount?.length > 0 && (
        <AutoAmountComponent
          name={name}
          wrapperClassName={autoAmountClassName}
          buttonClassName={buttonClassName}
          amounts={autoAmount}
          setValue={setAmount}
          initialAmount={formAmount}
          currency={currencySymbol}
          isDisabled={disabled}
          {...autoAmountProps}
        />
      )}
    </Box>
  );
};

export default AmountInputField;
