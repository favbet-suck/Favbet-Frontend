import { FC, useMemo } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useDeviceStore } from '@namespace/device';
import { AmountInputField, SelectField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { CUSTOM_AMOUNT_OPTION } from '../../../../../constants';
import {
  DAY,
  DURATION_DAY,
  DURATION_MONTH,
  DURATION_WEEK,
  MONTH,
  WEEK
} from '../constants';
import { useUaMandatoryLimits } from '../hooks/useUaMandatoryLimits';
import { DepositOptionsByPeriod, PeriodKey } from '../types';

import styles from './index.module.css';

const errorKey = 'web.responsiblegambling.v2.duration.limit.validvalue';

type Rules = {
  required?: string;
  pattern?: { value: RegExp; message: string };
  min?: {
    value: number | null;
    message: [string, number | null, number | null, { withRules: boolean }];
  };
  max?: {
    value: number | null;
    message: [string, number | null, number | null, { withRules: boolean }];
  };
};
type Props = {
  inputSize?: string;
  isEdit?: boolean;
  rules?: Rules;
  options: DepositOptionsByPeriod;
  validationTypes?: unknown; // eslint-disable-line react/no-unused-prop-types
  hasFormComponent?: boolean; // eslint-disable-line react/no-unused-prop-types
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
    const max = cfgByPeriod[p]?.customValue?.max ?? null;

    return {
      ...baseRules,
      min: {
        value: min,
        message: [errorKey, min, max, { withRules: false }]
      },
      max: {
        value: max,
        message: [errorKey, min, max, { withRules: false }]
      }
    };
  };

  return {
    day: build(DAY),
    week: build(WEEK),
    month: build(MONTH)
  };
};

const DurationLimitForm: FC<Props> = ({
  inputSize = 's',
  isEdit = false,
  rules = {},
  options
}) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();

  const { durationByPeriod } = useUaMandatoryLimits();

  const { control } = useFormContext();

  const dayValue = useWatch({ control, name: DURATION_DAY });
  const weekValue = useWatch({ control, name: DURATION_WEEK });
  const monthValue = useWatch({ control, name: DURATION_MONTH });

  const cfgByPeriod = durationByPeriod;

  const rulesByPeriod = useMemo(
    () => makeRulesByPeriod(rules, cfgByPeriod),
    [rules, cfgByPeriod, errorKey]
  );

  return (
    <div className={styles.form}>
      {/* DAY */}
      <SelectField
        name={DURATION_DAY}
        size={inputSize}
        label="web.responsiblegambling.v2.period.day"
        direction={isMobile ? 'column' : 'row'}
        options={options.day}
        disabled={isEdit}
        className={styles.wrapper}
        wrapperPopoverStyle={styles.wrapperPopover}
        data-role="multi-period-duration-day"
      />

      {dayValue === CUSTOM_AMOUNT_OPTION && (
        <AmountInputField
          name="durationDayCustom"
          size={inputSize}
          currency={t('web.responsiblegambling.v2.duration.custom.unit')}
          placeholder={t(
            'web.responsiblegambling.v2.duration.custom.placeholder'
          )}
          label={t('web.responsiblegambling.v2.duration.custom.label')}
          classNames={{ currencyClassName: styles.currency }}
          disabled={isEdit}
          inputType="tel"
          inputMode="numeric"
          onlyIntegers={true}
          isOnChangeValidation={true}
          rules={rulesByPeriod.day}
          maxLength={3}
          data-role="multi-period-duration-day-custom"
        />
      )}

      {/* WEEK */}
      <SelectField
        name={DURATION_WEEK}
        size={inputSize}
        label="web.responsiblegambling.v2.period.week"
        direction={isMobile ? 'column' : 'row'}
        options={options.week}
        disabled={isEdit}
        className={styles.wrapper}
        wrapperPopoverStyle={styles.wrapperPopover}
        data-role="multi-period-duration-week"
        renderContentInPortal={true}
      />

      {weekValue === CUSTOM_AMOUNT_OPTION && (
        <AmountInputField
          name="durationWeekCustom"
          size={inputSize}
          currency={t('web.responsiblegambling.v2.duration.custom.unit')}
          placeholder={t(
            'web.responsiblegambling.v2.duration.custom.placeholder'
          )}
          label={t('web.responsiblegambling.v2.duration.custom.label')}
          classNames={{ currencyClassName: styles.currency }}
          disabled={isEdit}
          inputType="tel"
          inputMode="numeric"
          onlyIntegers={true}
          isOnChangeValidation={true}
          rules={rulesByPeriod.week}
          maxLength={3}
          data-role="multi-period-duration-week-custom"
        />
      )}

      {/* MONTH */}
      <SelectField
        name={DURATION_MONTH}
        size={inputSize}
        label="web.responsiblegambling.v2.period.month"
        direction={isMobile ? 'column' : 'row'}
        options={options.month}
        disabled={isEdit}
        className={styles.wrapper}
        wrapperPopoverStyle={styles.wrapperPopover}
        data-role="multi-period-duration-month"
        renderContentInPortal={true}
      />

      {monthValue === CUSTOM_AMOUNT_OPTION && (
        <AmountInputField
          name="durationMonthCustom"
          size={inputSize}
          currency={t('web.responsiblegambling.v2.duration.custom.unit')}
          placeholder={t(
            'web.responsiblegambling.v2.duration.custom.placeholder'
          )}
          label={t('web.responsiblegambling.v2.duration.custom.label')}
          classNames={{ currencyClassName: styles.currency }}
          disabled={isEdit}
          inputType="tel"
          inputMode="numeric"
          onlyIntegers={true}
          isOnChangeValidation={true}
          maxLength={3}
          rules={rulesByPeriod.month}
          data-role="multi-period-duration-month-custom"
        />
      )}
    </div>
  );
};

export default DurationLimitForm;
