import { useMemo } from 'react';
import { FFunction, useI18n } from '@namespace/i18n';
import { limitFormat } from '../../../../utils/limitFormat';
import { NewLimitData } from '../../types';

interface FormatOptions {
  f: FFunction;
  format: string;
}

const mapLimits = (data: NewLimitData[] = [], { f, format }: FormatOptions) =>
  data.map(
    ({
      activeSince,
      activeTill,
      period,
      amount,
      availableAmount,
      id,
      periodEndDt
    }) => ({
      activeTill: limitFormat(activeTill, { f, format }),
      activeSince: limitFormat(activeSince, { f, format }),
      periodEndDt: limitFormat(periodEndDt, { f, format }),
      period,
      amount,
      availableAmount,
      id
    })
  );

const useFormattedLimits = (items: NewLimitData[]) => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  return useMemo(
    () =>
      mapLimits(items, {
        f,
        format: DATE_FORMATS_TYPES.DATE_WITH_TIME
      }),
    [items, f, DATE_FORMATS_TYPES.DATE_WITH_TIME]
  );
};

export default useFormattedLimits;
