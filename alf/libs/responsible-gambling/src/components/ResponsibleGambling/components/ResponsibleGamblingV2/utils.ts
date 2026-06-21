import { CUSTOM_AMOUNT_OPTION } from '../../../../constants';
import {
  DEPOSIT_PERIOD_TO_CUSTOM,
  DEPOSIT_PERIOD_TO_SELECT,
  DURATION_PERIOD_TO_CUSTOM,
  DURATION_PERIOD_TO_SELECT
} from './constants';
import {
  DepositDynamicValues,
  DurationDynamicValues,
  FormValues,
  MultiPeriodPayload,
  PeriodKey
} from './types';

type BackendDepositItem = {
  period: PeriodKey;
  threshold: string | number | null;
};

type BackendDurationItem = {
  period: PeriodKey;
  threshold: number | null;
};

const toNumberOrNull = (
  v: string | number | null | undefined
): number | null => {
  if (v === null || v === undefined || v === '') {
    return null;
  }
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : null;
};

export function buildDepositDynamicValues(
  data: BackendDepositItem[] | undefined,
  depositOptions: Record<PeriodKey, Array<{ value: string | number }>>
): DepositDynamicValues {
  const defaults: DepositDynamicValues = {};

  (data ?? []).forEach(({ period, threshold }) => {
    const amountNum = toNumberOrNull(threshold);
    if (amountNum === null) {
      return;
    }

    const selectName = DEPOSIT_PERIOD_TO_SELECT[period];
    const customName = DEPOSIT_PERIOD_TO_CUSTOM[period];

    // compare as strings to avoid 1000 vs "1000" issues
    const optionValues = new Set(
      depositOptions[period].map((o) => String(o.value))
    );
    const amountKey = String(amountNum);

    if (optionValues.has(amountKey)) {
      // ✅ preset (or already present in options)
      defaults[selectName] = amountKey; // keep as number (usually matches preset options)
      defaults[customName] = '';
    } else {
      // ✅ custom
      defaults[selectName] = CUSTOM_AMOUNT_OPTION;
      defaults[customName] = amountKey; // string for AmountInputField
    }
  });

  return defaults;
}

const inOptions = (opts: Array<{ value: string | number }>, v: number) =>
  opts.some((o) => String(o.value) === String(v));

export function buildDurationDynamicValues(
  data: BackendDurationItem[] | undefined, // threshold = minutes
  durationOptions: Record<PeriodKey, Array<{ value: string | number }>>
): DurationDynamicValues {
  const defaults: DurationDynamicValues = {};

  (data ?? []).forEach(({ period, threshold }) => {
    const minutes = toNumberOrNull(threshold);
    if (minutes === null) {
      return;
    }

    const selectName = DURATION_PERIOD_TO_SELECT[period];
    const customName = DURATION_PERIOD_TO_CUSTOM[period];

    const isPreset = inOptions(durationOptions[period], minutes);

    if (isPreset) {
      // ✅ preset: store minutes in select
      defaults[selectName] = String(minutes);
      defaults[customName] = '';
    } else {
      // ✅ custom: show hours in input
      defaults[selectName] = CUSTOM_AMOUNT_OPTION;
      defaults[customName] = String(minutes / 60); // hours displayed
    }
  });

  return defaults;
}

const PERIODS = ['day', 'week', 'month'] as const;
const capitalize = (v: string) => v[0].toUpperCase() + v.slice(1);

export const mapLimitsToPayload = (values: FormValues): MultiPeriodPayload => {
  const depositData = PERIODS.map((period) => {
    const key = `deposit${capitalize(period)}` as keyof FormValues;
    const customKey = `deposit${capitalize(period)}Custom` as keyof FormValues;

    return {
      period,
      threshold:
        values[key] === CUSTOM_AMOUNT_OPTION
          ? String(values[customKey] || 0)
          : String(values[key] || 0)
    };
  });

  const durationData = PERIODS.map((period) => {
    const key = `duration${capitalize(period)}` as keyof FormValues;
    const customKey = `duration${capitalize(period)}Custom` as keyof FormValues;

    const selected = values[key];

    const minutes =
      selected === CUSTOM_AMOUNT_OPTION
        ? Math.round(Number(values[customKey] || 0) * 60) // hours -> minutes
        : Number(selected || 0); // preset already in minutes

    return {
      period,
      threshold: minutes
    };
  });

  return [
    {
      type: 'deposit_multi_period',
      data: depositData
    },
    {
      type: 'game_activity_multi_period',
      data: durationData
    }
  ];
};
