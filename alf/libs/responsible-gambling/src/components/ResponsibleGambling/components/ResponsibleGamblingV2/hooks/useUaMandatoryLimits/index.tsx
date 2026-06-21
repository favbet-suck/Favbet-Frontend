import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { type TFunction, useI18n } from '@namespace/i18n';
import { PeriodKey } from '../../types';

type Preset = {
  requestValue: number;
  displayKeyWeb?: string;
};

export type LimitConfig = {
  period: PeriodKey;
  defaultValue?: number;
  titleKeyWeb?: string;
  titleKey?: string;
  customValue?: { min?: number; max?: number };
  presets?: Preset[];
};

type UaRegulation = {
  limits_v2?: {
    depositLimits?: LimitConfig[];
    durationLimits?: LimitConfig[];
  };
};

type Option = { title: string; value: PeriodKey | string };
type PresetOption = { title: string; value: number | string };

const buildPresetOptions = (
  cfg: LimitConfig | undefined,
  t: TFunction
): PresetOption[] => {
  const presets = cfg?.presets ?? [];
  return presets.map(({ requestValue, displayKeyWeb }) => ({
    title: t(displayKeyWeb ?? String(requestValue)),
    value: requestValue
  }));
};

export const useUaMandatoryLimits = () => {
  const { t } = useI18n();
  const { uaRegulation = {} } = useOtherSettings() as {
    uaRegulation?: UaRegulation;
  };

  const limitsV2 = uaRegulation?.limits_v2 ?? {};
  const depositLimits = limitsV2.depositLimits ?? [];
  const durationLimits = limitsV2.durationLimits ?? [];

  const depositByPeriod = useMemo(() => {
    return depositLimits.reduce<Record<PeriodKey, LimitConfig | undefined>>(
      (acc, item) => {
        acc[item.period] = item;
        return acc;
      },
      { day: undefined, week: undefined, month: undefined }
    );
  }, [depositLimits]);

  const durationByPeriod = useMemo(() => {
    return durationLimits.reduce<Record<PeriodKey, LimitConfig | undefined>>(
      (acc, item) => {
        acc[item.period] = item;
        return acc;
      },
      { day: undefined, week: undefined, month: undefined }
    );
  }, [durationLimits]);

  // Build period list (prefer deposit, fallback duration)
  const periodSource = depositLimits.length ? depositLimits : durationLimits;

  const periodOptions: Option[] = useMemo(() => {
    return periodSource.map(({ titleKeyWeb, titleKey, period }) => ({
      title: t(titleKeyWeb ?? titleKey ?? period),
      value: period
    }));
  }, [periodSource, t]);

  const defaultPeriod: PeriodKey | undefined = useMemo(() => {
    const withDefaultValue = periodSource.find(
      (x) => typeof x.defaultValue === 'number'
    );
    return withDefaultValue?.period ?? periodSource[0]?.period;
  }, [periodSource]);

  const getDepositOptions = (period: PeriodKey) =>
    buildPresetOptions(depositByPeriod[period], t);
  const getDurationOptions = (period: PeriodKey) =>
    buildPresetOptions(durationByPeriod[period], t);

  return {
    depositByPeriod,
    durationByPeriod,
    periodOptions, // [{ title, value: 'day'|'week'|'month' }]
    defaultPeriod, // 'day'|'week'|'month'|undefined
    getDepositOptions, // (periodKey) => preset options (value=number seconds)
    getDurationOptions
  };
};
