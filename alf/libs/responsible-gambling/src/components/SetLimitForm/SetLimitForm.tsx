import { FC, useEffect, useState } from 'react';
import { get } from 'lodash-es';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings, useSiteSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  AmountInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SelectField,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { CUSTOM_AMOUNT_OPTION, CUSTOM_SESSION_DURATION } from '../../constants';
import { getLimitPeriod } from '../../utils/getLimitPeriod';
import { SaveLimitsArgs } from '../GamingActivity/types';
import { RemainingLimit } from '../Limits/components/RemainingLimit';
import useLimitPresets from './hooks/useLimitPresets';
import { getDynamicValues } from './utils/getDynamicValues';
import { getPopoverTextByPeriod } from './utils/getPopoverTextByPeriod';
import { Configuration } from './types';

import styles from './index.module.css';

interface IProps {
  onSubmit: (data: SaveLimitsArgs) => void;
  inputSize?: string;
  buttonSize?: string;
  currencyClassName?: string;
  isShowTooltipText?: boolean;
  isNextButton?: boolean;
}

const SetLimitForm: FC<IProps> = ({
  onSubmit,
  inputSize = 's',
  buttonSize = 'l',
  currencyClassName = '',
  isShowTooltipText = false,
  isNextButton = false
}) => {
  const {
    defaultCurrency: currency,
    mgaCurrency,
    limits
  } = useUserStore(['defaultCurrency', 'mgaCurrency', 'limits']);
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();

  const gameActivityLimit = get(limits, 'gameActivity[0]', null);
  const maxDepositLimit = get(limits, 'maxDeposit[0]', null);
  const [isEdit, setIsEdit] = useState(
    Boolean(gameActivityLimit && maxDepositLimit)
  );
  const [isSavedLimitsPeriodChanged, setIsSavedLimitsPeriodChanged] =
    useState(false);
  const [isCurrentPeriodEqualSavedPeriod, setIsCurrentPeriodEqualSavedPeriod] =
    useState(false);

  useEffect(() => {
    setIsEdit(Boolean(gameActivityLimit && maxDepositLimit));
  }, [gameActivityLimit, maxDepositLimit]);

  const now = new Date().getTime();
  const EDITING_DISABLED =
    new Date(maxDepositLimit?.changeAllowedFrom * 1000).getTime() > now ||
    new Date(gameActivityLimit?.changeAllowedFrom * 1000).getTime() > now;

  const { uaRegulation = {} } = useOtherSettings();
  const { responsibleGambling = {} } = useSiteSettings();
  const { isRemainingLimitsVisible = false } = responsibleGambling;

  const { requestValue: defaultPeriod } =
    (uaRegulation.limits || []).find((i: Configuration) => i.default) ?? {};
  const defaultValues = { period: defaultPeriod };
  const formMethods = useFormMethods({ defaultValues });

  const { watch } = formMethods;
  const limit = watch('limit');
  const duration = watch('duration');
  const period = watch('period');

  const {
    defaultConfig: { depositLimit, durationLimit },
    options
  } = useLimitPresets(period);

  const dynamicValues = getDynamicValues({
    isEdit,
    depositLimit,
    durationLimit,
    gameActivityLimit,
    maxDepositLimit,
    options,
    isSavedLimitsPeriodChanged
  });

  useEffect(() => {
    if (!gameActivityLimit?.period || !maxDepositLimit?.period || isEdit) {
      return;
    }

    const isPeriodsAreEqual =
      period === gameActivityLimit.period && period === maxDepositLimit.period;

    if (isPeriodsAreEqual) {
      setIsCurrentPeriodEqualSavedPeriod(true);
      return;
    }

    if (isCurrentPeriodEqualSavedPeriod) {
      setIsSavedLimitsPeriodChanged(true);
    }
  }, [
    period,
    gameActivityLimit,
    maxDepositLimit,
    isEdit,
    isCurrentPeriodEqualSavedPeriod
  ]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_OPEN,
      attributes: { settings: 'mandatory_limits' }
    });
  }, []);

  const onSubmitButton = (...props: [SaveLimitsArgs]) => {
    if (isEdit) {
      setIsEdit(false);
    } else {
      const limitPeriod = getLimitPeriod(props[0].period);
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'mandatory_limits',
          ...(limitPeriod && {
            deposit_period: limitPeriod
          }),
          max_deposit_amount: Number(
            props[0]?.limit === CUSTOM_AMOUNT_OPTION
              ? props[0]?.amount
              : props[0]?.limit
          ),
          ...(props[0]?.duration && {
            max_game_duration: Number(
              props[0]?.duration === CUSTOM_SESSION_DURATION
                ? props[0]?.durationAmount
                : Number(props[0]?.duration) / 60 / 60
            )
          })
        }
      });
      onSubmit(...props);
      setIsSavedLimitsPeriodChanged(false);
    }
  };
  const selectDirection = isMobile ? 'column' : 'row';
  const limitSelectTooltipText = isShowTooltipText && [
    t('web.responsiblegambling.gamingactivity.form.period.hint')
  ];
  const amountSelectTooltipText =
    isShowTooltipText && getPopoverTextByPeriod(options, 'limit', period, t);
  const durationSelectTooltipText =
    isShowTooltipText && getPopoverTextByPeriod(options, 'duration', period, t);
  const showLimitAmountInput = limit === CUSTOM_AMOUNT_OPTION;
  const showSessionDurationAmountInput = duration === CUSTOM_SESSION_DURATION;
  const sessionDurationValidationTypes = [
    FORM_VALIDATION_TYPES.REQUIRED,
    FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
    {
      type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
      parameters: [
        durationLimit?.customValue?.min,
        'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.error1',
        [
          durationLimit?.customValue?.min,
          durationLimit?.customValue?.max,
          { withValue: false }
        ]
      ]
    },
    {
      type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
      parameters: [
        durationLimit?.customValue?.max,
        'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.error1',
        [
          durationLimit?.customValue?.min,
          durationLimit?.customValue?.max,
          { withValue: false }
        ]
      ]
    }
  ];
  const currencyUnits = mgaCurrency ?? currency;

  return (
    <>
      <FormBuilder
        wrapperClassName={styles.form}
        onSubmit={onSubmitButton}
        formConfig={{ mode: 'onSubmit' }}
        formProps={{ dynamicValues }}
        formMethods={formMethods}
      >
        <SelectField
          name="period"
          size={inputSize}
          label="web.responsiblegambling.simplifiedinterface.depositlimits.period.label"
          direction={selectDirection}
          options={options.period}
          disabled={isEdit}
          className={styles.wrapper}
          wrapperPopoverStyle={styles.wrapperPopover}
          data-role="mandatory-limit-period"
          tooltipText={limitSelectTooltipText}
        />
        <SelectField
          name="limit"
          size={inputSize}
          label="web.responsiblegambling.simplifiedinterface.depositlimits.amount.label"
          direction={selectDirection}
          options={options.limit}
          disabled={isEdit}
          className={styles.wrapper}
          wrapperPopoverStyle={styles.wrapperPopover}
          data-role="mandatory-limit-deposit-amount"
          tooltipText={amountSelectTooltipText}
        />
        {showLimitAmountInput && (
          <AmountInputField
            currency={currencyUnits}
            placeholder={t(
              'web.responsiblegambling.simplifiedinterface.depositlimits.custom.placeholder'
            )}
            size={inputSize}
            label="web.responsiblegambling.simplifiedinterface.depositlimits.custom.label"
            name="amount"
            inputType="tel"
            inputMode="numeric"
            data-role="mandatory-limit-amount-custom"
            validationTypes={[
              FORM_VALIDATION_TYPES.REQUIRED,
              FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
              {
                type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
                parameters: [
                  depositLimit?.customValue?.min,
                  'web.responsiblegambling.simplifiedinterface.depositlimits.amount.error'
                ]
              }
            ]}
            classNames={{ currencyClassName }}
            formatRules={{ allowNull: true }}
            isOnChangeValidation={true}
            truncateAfterAmount={10 ** 15}
            onlyIntegers={true}
            disabled={isEdit}
          />
        )}
        {isRemainingLimitsVisible && maxDepositLimit && (
          <RemainingLimit limit={maxDepositLimit} units={currencyUnits} />
        )}
        <SelectField
          name="duration"
          size={inputSize}
          label="web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.label"
          direction={selectDirection}
          options={options.duration}
          disabled={isEdit}
          className={styles.wrapper}
          wrapperPopoverStyle={styles.wrapperPopover}
          data-role="mandatory-limit-session-duration"
          tooltipText={durationSelectTooltipText}
          renderContentInPortal={true}
        />
        {showSessionDurationAmountInput && (
          <AmountInputField
            currency={t(
              'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.hours1'
            )}
            placeholder={t(
              'web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.custom.placeholder'
            )}
            size={inputSize}
            label="web.responsiblegambling.simplifiedinterface.depositlimits.sessionduration.custom.label"
            name="durationAmount"
            dependsOnField="period"
            validationTypes={sessionDurationValidationTypes}
            classNames={{ currencyClassName }}
            formatRules={{ allowNull: true }}
            isOnChangeValidation={true}
            inputType="tel"
            inputMode="numeric"
            onlyIntegers={true}
            disabled={isEdit}
          />
        )}
        {gameActivityLimit && isRemainingLimitsVisible && (
          <RemainingLimit
            limit={gameActivityLimit}
            units={currencyUnits}
            unitType="time"
          />
        )}
        <SubmitButton
          classNames={{ className: styles.submitButton }}
          size={buttonSize}
          isNextButton={isNextButton}
          value={t(
            isEdit
              ? 'web.responsiblegambling.simplifiedinterface.editbutton'
              : 'web.responsiblegambling.simplifiedinterface.savebutton'
          )}
          disabled={EDITING_DISABLED}
        />
      </FormBuilder>
    </>
  );
};

export default SetLimitForm;
