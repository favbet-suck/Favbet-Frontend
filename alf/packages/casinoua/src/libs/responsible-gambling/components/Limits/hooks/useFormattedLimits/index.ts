import { useMemo } from 'react';
import { useI18n } from '@namespace/i18n';
import { limitFormat } from '@namespace/responsible-gambling';
import { NewLimitData } from '../../types';

type LimitFormatOptions = Parameters<typeof limitFormat>[1];

const mapLimits = (
  data: NewLimitData[] = [],
  { f, format }: LimitFormatOptions
) =>
  data.map(({ activeSince, activeTill, period, amount, id }) => ({
    activeTill: limitFormat(activeTill, { f, format }),
    activeSince: limitFormat(activeSince, { f, format }),
    period,
    amount,
    id
  }));

const useFormattedLimits = (items: NewLimitData[]) => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  return useMemo(
    () =>
      mapLimits(items, {
        f,
        format: DATE_FORMATS_TYPES.CASINO_ROUNDS_DATE_FORMAT
      }),
    [items, f, DATE_FORMATS_TYPES.CASINO_ROUNDS_DATE_FORMAT]
  );
};

export default useFormattedLimits;
