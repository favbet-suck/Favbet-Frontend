import { FC, PropsWithChildren, useCallback, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { isString } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useOtherSettings, useSiteSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  AmountInputField,
  Button,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  RadioGroup,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { LIMITS_PERIODS } from '../../../../constants';
import { responsibleGamblingActions } from '../../../../store/actions';
import { useResponsibleGamblingStore } from '../../../../store/store';
import { getLimitPeriod } from '../../../../utils/getLimitPeriod';
import { getPeriodElements } from '../../../../utils/getPeriodElements';
import { ResponsibleGamblingType, UserLimitPeriod } from '../../types';
import { RemainingLimit } from '../RemainingLimit';

import styles from './index.module.css';

const { SET_IS_EDIT } = responsibleGamblingActions;

interface IProps extends PropsWithChildren {
  type: ResponsibleGamblingType;
  isEditable: boolean;
  isDisabled: boolean;
  onSubmit: (data: UserLimitPeriod) => void;
  currency: string;
  period: number | string;
  amount: number | string;
  className?: string;
  formClassName?: string;
  isLoaded: boolean;
  amountInputProps?: Record<string, unknown>;
  availableAmount: number | string;
  periodEndDt: number | string;
}

export const LimitForm: FC<IProps> = ({
  type,
  isEditable = true,
  isDisabled = false,
  onSubmit,
  currency,
  period,
  amount,
  className = '',
  formClassName = '',
  isLoaded,
  children,
  amountInputProps,
  availableAmount,
  periodEndDt
}) => {
  const { isEdit, isFormEnabled } = useResponsibleGamblingStore(
    type as ResponsibleGamblingType
  );
  const defaultValues = {
    amount,
    period
  };

  const formMethods = useFormMethods({ defaultValues });
  const { reset } = formMethods;
  const isInputDisabled = isDisabled || !isEdit || !isEditable;
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const { hasCurrencyConvertation = false } = useOtherSettings();
  const { responsibleGambling } = useSiteSettings();
  const { isRemainingLimitsVisible = false } = responsibleGambling;

  const translate = useCallback(
    (key: string) => t(`responsibleGambling.limits.form.${key}`),
    [t]
  );

  const elements = useMemo(
    () => getPeriodElements(LIMITS_PERIODS, isInputDisabled, translate),
    [isInputDisabled, translate]
  );

  const fieldsDirection = isMobile ? 'column' : 'row';

  const submitHandler = useCallback(
    (data: UserLimitPeriod) => {
      onSubmit(data);
      SET_IS_EDIT({ limitType: type, isEdit: false });
    },
    [onSubmit, type]
  );

  useEffect(() => {
    if (amount) {
      SET_IS_EDIT({ limitType: type, isEdit: false });
    }
  }, [amount]);

  useEffect(() => {
    const isEditModeEnabledByUser = isEdit && isFormEnabled;
    const isUserSavedLimitDuringCurrentSession =
      !isEdit && isFormEnabled && amount;

    const shouldPreventEditModeToggling =
      isEditModeEnabledByUser ||
      isUserSavedLimitDuringCurrentSession ||
      !isLoaded;

    if (shouldPreventEditModeToggling) {
      return;
    }

    SET_IS_EDIT({ limitType: type, isEdit: !amount });
  }, [isLoaded]);

  const handleEdit = useCallback(() => {
    SET_IS_EDIT({ limitType: type, isEdit: !isEdit });
  }, [isEdit, type]);

  useEffect(() => {
    if (isLoaded) {
      reset({
        amount,
        period: isString(defaultValues.period)
          ? defaultValues.period
          : getLimitPeriod(defaultValues.period)
      });
    }
  }, [isLoaded]);

  useEffect(() => {
    if (isDisabled) {
      reset({
        amount: defaultValues.amount,
        period: isString(defaultValues.period)
          ? defaultValues.period
          : getLimitPeriod(defaultValues.period)
      });
    }
  }, [isDisabled]);

  const dynamicValues = useMemo(() => {
    return { amount, period: getLimitPeriod(period) };
  }, [amount, isEdit, period]);

  const isProgressBarVisible =
    isRemainingLimitsVisible &&
    type === 'lossLimit' &&
    Boolean(periodEndDt) &&
    Boolean(availableAmount);

  return (
    <Box direction="column" className={clsx(styles.wrapper, className)}>
      {children}
      <FormBuilder
        formConfig={{ defaultValues }}
        formProps={{ dynamicValues }}
        formMethods={formMethods}
        onSubmit={submitHandler}
        wrapperClassName={clsx(
          styles.form,
          isDisabled && styles.disabled,
          formClassName
        )}
      >
        <RadioGroup
          name="period"
          key={
            isInputDisabled
              ? 'unavailable-input-radio-group'
              : 'available-input-radio-group'
          }
          size="m"
          label="responsibleGambling.limits.form.period"
          direction={fieldsDirection}
          elements={elements}
          validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        />
        <AmountInputField
          label="responsibleGambling.limits.form.limitSum"
          name="amount"
          disabled={isInputDisabled}
          displayCurrencyConvertation={hasCurrencyConvertation}
          currency={currency}
          inputType="text"
          data-role="mandatory-limit-amount-custom"
          validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
          isOnChangeValidation={!isInputDisabled}
          formatRules={{ allowNull: false }}
          amountInputProps={amountInputProps}
        />
        {isProgressBarVisible && (
          <RemainingLimit
            limit={{ amount, availableAmount, periodEndDt }}
            units={currency}
          />
        )}
        {isEditable &&
          (isEdit ? (
            <SubmitButton
              value="responsibleGambling.limits.form.save"
              disabled={isDisabled}
            />
          ) : (
            <Button
              actionType="color1"
              intent="primary"
              onClick={handleEdit}
              value="responsibleGambling.limits.form.edit"
              disabled={isDisabled}
            />
          ))}
      </FormBuilder>
    </Box>
  );
};
