import { FC, useMemo } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useDeviceStore } from '@namespace/device';
import { AmountInputField, SelectField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { CUSTOM_AMOUNT_OPTION } from '../../../../../constants';
import {
  DAY,
  DEPOSIT_DAY,
  DEPOSIT_MONTH,
  DEPOSIT_WEEK,
  MONTH,
  WEEK
} from '../constants';
import { useUaMandatoryLimits } from '../hooks/useUaMandatoryLimits';
import { DepositOptionsByPeriod, PeriodKey } from '../types';

import styles from './index.module.css';

const errorKey = 'web.responsiblegambling.v2.deposit.limit.minvalue';

type Rules = {
  required?: string;
  pattern?: { value: RegExp; message: string };
  min?: { value: number | null; message: [string, number | null] };
  max?: { value: number | null; message: [string, number | null] };
};
type Props = {
  inputSize?: string;
  isEdit?: boolean;
  rules?: Rules;
  options: DepositOptionsByPeriod;
  validationTypes?: unknown; // eslint-disable-line react/no-unused-prop-types
  hasFormComponent: boolean; // eslint-disable-line react/no-unused-prop-types
};

const makeRulesByPeriod = (
  baseRules: Rules,
  cfgByPeriod: Record<
    PeriodKey,
    { customValue?: { min?: number; max?: number } } | undefined
  >
): Record<PeriodKey, Rules> => {
  const build = (p: PeriodKey): Rules => {
    const min = cfgByPeriod[p]?.customValue?.min ?? null;

    return {
      ...baseRules,
      min: {
        value: min,
        message: [errorKey, min]
      }
    };
  };

  return {
    day: build(DAY),
    week: build(WEEK),
    month: build(MONTH)
  };
};

const DepositLimitForm: FC<Props> = ({
  inputSize = 's',
  isEdit = false,
  rules = {},
  options
}) => {
  const { defaultCurrency: currency, mgaCurrency } = useUserStore([
    'defaultCurrency',
    'mgaCurrency'
  ]);
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();

  const { control } = useFormContext();

  const dayValue = useWatch({ control, name: DEPOSIT_DAY });
  const weekValue = useWatch({ control, name: DEPOSIT_WEEK });
  const monthValue = useWatch({ control, name: DEPOSIT_MONTH });

  const { depositByPeriod } = useUaMandatoryLimits();
  const cfgByPeriod = depositByPeriod;

  const rulesByPeriod = useMemo(
    () => makeRulesByPeriod(rules, cfgByPeriod),
    [rules, cfgByPeriod, errorKey]
  );

  return (
    <div className={styles.form}>
      {/* DAY */}
      <SelectField
        name="depositDay"
        size={inputSize}
        label="web.responsiblegambling.v2.period.day"
        direction={isMobile ? 'column' : 'row'}
        options={options.day}
        disabled={isEdit}
        className={styles.wrapper}
        wrapperPopoverStyle={styles.wrapperPopover}
        data-role="multi-period-deposit-day"
      />

      {dayValue === CUSTOM_AMOUNT_OPTION && (
        <AmountInputField
          name="depositDayCustom"
          size={inputSize}
          currency={mgaCurrency ?? currency}
          placeholder={t(
            'web.responsiblegambling.simplifiedinterface.depositlimits.custom.placeholder'
          )}
          label={t('web.responsiblegambling.v2.deposit.custom.label')}
          classNames={{ currencyClassName: styles.currency }}
          disabled={isEdit}
          inputType="tel"
          inputMode="numeric"
          onlyIntegers={true}
          isOnChangeValidation={true}
          rules={rulesByPeriod.day}
          data-role="multi-period-deposit-day-custom"
          maxLength={15}
        />
      )}

      {/* WEEK */}
      <SelectField
        name="depositWeek"
        size={inputSize}
        label="web.responsiblegambling.v2.period.week"
        direction={isMobile ? 'column' : 'row'}
        options={options.week}
        disabled={isEdit}
        className={styles.wrapper}
        wrapperPopoverStyle={styles.wrapperPopover}
        data-role="multi-period-deposit-week"
      />

      {weekValue === CUSTOM_AMOUNT_OPTION && (
        <AmountInputField
          name="depositWeekCustom"
          size={inputSize}
          currency={mgaCurrency ?? currency}
          placeholder={t(
            'web.responsiblegambling.simplifiedinterface.depositlimits.custom.placeholder'
          )}
          label={t('web.responsiblegambling.v2.deposit.custom.label')}
          classNames={{ currencyClassName: styles.currency }}
          disabled={isEdit}
          inputType="tel"
          inputMode="numeric"
          onlyIntegers={true}
          isOnChangeValidation={true}
          rules={rulesByPeriod.week}
          maxLength={15}
          data-role="multi-period-deposit-week-custom"
        />
      )}

      {/* MONTH */}
      <SelectField
        name="depositMonth"
        size={inputSize}
        label="web.responsiblegambling.v2.period.month"
        direction={isMobile ? 'column' : 'row'}
        options={options.month}
        disabled={isEdit}
        className={styles.wrapper}
        wrapperPopoverStyle={styles.wrapperPopover}
        data-role="multi-period-deposit-month"
      />

      {monthValue === CUSTOM_AMOUNT_OPTION && (
        <AmountInputField
          name="depositMonthCustom"
          size={inputSize}
          currency={mgaCurrency ?? currency}
          placeholder={t(
            'web.responsiblegambling.simplifiedinterface.depositlimits.custom.placeholder'
          )}
          label={t('web.responsiblegambling.v2.deposit.custom.label')}
          classNames={{ currencyClassName: styles.currency }}
          disabled={isEdit}
          inputType="tel"
          inputMode="numeric"
          onlyIntegers={true}
          isOnChangeValidation={true}
          rules={rulesByPeriod.month}
          maxLength={15}
          data-role="multi-period-deposit-month-custom"
        />
      )}
    </div>
  );
};

export default DepositLimitForm;
