import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { get } from 'lodash-es';
import { AText, Box, InfoMessage } from '@alf/uikit';
import {
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { CUSTOM_AMOUNT_OPTION } from '../../../../../constants';
import { PERIODS } from '../constants';
import DepositLimitFields from '../DepositLimitFields';
import DurationLimitFields from '../DurationLimitFields';
import { useUaMandatoryLimits } from '../hooks/useUaMandatoryLimits';
import { FormValues, MultiPeriodPayload, PeriodKey } from '../types';
import {
  buildDepositDynamicValues,
  buildDurationDynamicValues,
  mapLimitsToPayload
} from '../utils';

import styles from './index.module.css';

const DEPOSIT_CUSTOM_AMOUNT_OPTION_TEXT =
  'web.responsiblegambling.v2.deposit.amount.custom';
const DURATION_CUSTOM_AMOUNT_OPTION_TEXT =
  'web.responsiblegambling.v2.duration.custom';

type LimitOptionValue = string | number;

type LimitOption = {
  title: string;
  value: LimitOptionValue;
};

interface IProps {
  buttonSize?: string;
  isNextButton?: boolean;
  onSubmit: (data: MultiPeriodPayload) => void;
}

const baseValidationTypes = [
  FORM_VALIDATION_TYPES.REQUIRED,
  FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
  {
    type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
    parameters: [150]
  }
];
export const ResponsibleGamblingV2Form: FC<IProps> = ({
  buttonSize = 's',
  isNextButton = false,
  onSubmit
}) => {
  const { limits } = useUserStore(['limits']);

  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const {
    depositByPeriod,
    durationByPeriod,
    getDepositOptions,
    getDurationOptions
  } = useUaMandatoryLimits();

  const {
    day: depositDayCfg,
    week: depositWeekCfg,
    month: depositMonthCfg
  } = depositByPeriod;

  const depositDefaultValues = useMemo(
    () => ({
      depositDay:
        depositDayCfg?.defaultValue ??
        depositDayCfg?.presets?.[0]?.requestValue ??
        '',
      depositWeek:
        depositWeekCfg?.defaultValue ??
        depositWeekCfg?.presets?.[0]?.requestValue ??
        '',
      depositMonth:
        depositMonthCfg?.defaultValue ??
        depositMonthCfg?.presets?.[0]?.requestValue ??
        '',
      depositDayCustom: '',
      depositWeekCustom: '',
      depositMonthCustom: ''
    }),
    [depositDayCfg, depositWeekCfg, depositMonthCfg]
  );

  const {
    day: durationDayCfg,
    week: durationWeekCfg,
    month: durationMonthCfg
  } = durationByPeriod;

  const durationDefaultValues = useMemo(
    () => ({
      durationDay:
        durationDayCfg?.defaultValue ??
        durationDayCfg?.presets?.[0]?.requestValue ??
        '',
      durationWeek:
        durationWeekCfg?.defaultValue ??
        durationWeekCfg?.presets?.[0]?.requestValue ??
        '',
      durationMonth:
        durationMonthCfg?.defaultValue ??
        durationMonthCfg?.presets?.[0]?.requestValue ??
        '',
      durationDayCustom: '',
      durationWeekCustom: '',
      durationMonthCustom: ''
    }),
    [durationDayCfg, durationWeekCfg, durationMonthCfg]
  );

  const gameActivityLimit = get(limits, 'gameActivityMultiPeriod[0]', null);
  const maxDepositLimit = get(limits, 'depositMultiPeriod[0]', null);

  const depositOptions = useMemo(() => {
    return PERIODS.reduce<Record<PeriodKey, LimitOption[]>>(
      (acc, period) => {
        acc[period] = [
          ...getDepositOptions(period),
          {
            title: t(DEPOSIT_CUSTOM_AMOUNT_OPTION_TEXT),
            value: CUSTOM_AMOUNT_OPTION
          }
        ];
        return acc;
      },
      {} as Record<PeriodKey, LimitOption[]>
    );
  }, [getDepositOptions, t]);
  const durationOptions = useMemo(() => {
    return PERIODS.reduce<Record<PeriodKey, LimitOption[]>>(
      (acc, period) => {
        acc[period] = [
          ...getDurationOptions(period),
          {
            title: t(DURATION_CUSTOM_AMOUNT_OPTION_TEXT),
            value: CUSTOM_AMOUNT_OPTION
          }
        ];
        return acc;
      },
      {} as Record<PeriodKey, LimitOption[]>
    );
  }, [getDurationOptions, t]);

  const depositDynamicValues = useMemo(() => {
    return buildDepositDynamicValues(maxDepositLimit?.data, depositOptions);
  }, [maxDepositLimit?.data, depositOptions]);
  const durationDynamicValues = useMemo(() => {
    return buildDurationDynamicValues(gameActivityLimit?.data, durationOptions);
  }, [gameActivityLimit?.data, durationOptions]);
  const dynamicValues = useMemo(
    () => ({ ...depositDynamicValues, ...durationDynamicValues }),
    [depositDynamicValues, durationDynamicValues]
  );

  const defaultValues = useMemo(
    () => ({ ...depositDefaultValues, ...durationDefaultValues }),
    [depositDefaultValues, durationDefaultValues]
  );
  const formMethods = useFormMethods({ defaultValues });
  const hasSavedLimits = Boolean(gameActivityLimit && maxDepositLimit);
  const [isEdit, setIsEdit] = useState(hasSavedLimits);

  useEffect(() => {
    setIsEdit(hasSavedLimits);
  }, [hasSavedLimits]);

  const dynamicKey = useMemo(
    () => JSON.stringify(dynamicValues),
    [dynamicValues]
  );

  const lastKeyRef = useRef<string>('');

  useEffect(() => {
    if (!Object.keys(dynamicValues).length) {
      return;
    }
    if (lastKeyRef.current === dynamicKey) {
      return;
    }

    lastKeyRef.current = dynamicKey;
    formMethods.reset(dynamicValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dynamicKey]);
  const now = Date.now();

  const EDITING_DISABLED =
    new Date(maxDepositLimit?.changeAllowedFrom * 1000).getTime() > now ||
    new Date(gameActivityLimit?.changeAllowedFrom * 1000).getTime() > now;

  const date = gameActivityLimit?.changeAllowedFrom
    ? f
        .getDateTime({ date: gameActivityLimit.changeAllowedFrom })
        .toFormat(DATE_FORMATS_TYPES.LIMIT_GAME_ACTIVITY_TIME)
    : '';
  const onSubmitButton = (values: FormValues) => {
    if (isEdit) {
      setIsEdit(false);
    } else {
      const payload = mapLimitsToPayload(values);
      onSubmit(payload);
    }
  };

  return (
    <Box direction="column" className={styles.wrapper} gap="ms">
      {EDITING_DISABLED && (
        <Box justify="center">
          <InfoMessage
            className={styles.fromDateInfo}
            color="notification_txt_color_1"
            align="center"
            breed="B"
          >
            {t('web.responsiblegambling.v2.changingavaliability', [date])}
          </InfoMessage>
        </Box>
      )}
      <FormBuilder
        wrapperClassName={styles.form}
        onSubmit={onSubmitButton}
        formConfig={{ mode: 'onSubmit' }}
        formProps={{ dynamicValues }}
        formMethods={formMethods}
      >
        {/* Deposit */}
        <Box direction="column" className={styles.gamblingBlock}>
          <AText
            breed="BU"
            size="xl"
            color="po_txt_color_1"
            className={styles.gamblingBlockTitle}
          >
            {t('web.responsiblegambling.v2.deposit.title')}
          </AText>
          <AText
            breed="R"
            size="s"
            color="po_txt_color_3"
            className={styles.gamblingBlockDescription}
          >
            {t('web.responsiblegambling.v2.deposit.description')}
          </AText>
          <DepositLimitFields
            isEdit={isEdit}
            options={depositOptions}
            hasFormComponent={true}
            validationTypes={baseValidationTypes}
          />
        </Box>

        {/* Duration */}
        <Box direction="column" className={styles.gamblingBlock}>
          <AText
            breed="BU"
            size="xl"
            color="po_txt_color_1"
            className={styles.gamblingBlockTitle}
          >
            {t('web.responsiblegambling.v2.gameduration.title')}
          </AText>
          <AText
            breed="R"
            size="s"
            color="po_txt_color_3"
            className={styles.gamblingBlockDescription}
          >
            {t('web.responsiblegambling.v2.gameduration.description')}
          </AText>
          <DurationLimitFields
            isEdit={isEdit}
            options={durationOptions}
            hasFormComponent={true}
            validationTypes={baseValidationTypes}
          />
        </Box>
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
    </Box>
  );
};
