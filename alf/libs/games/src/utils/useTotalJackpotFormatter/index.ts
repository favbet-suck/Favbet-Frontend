import { useCallback } from 'react';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { formatNumToAmount } from '../formatNumToAmount';

export const useTotalJackpotFormatter = (
  currency: string,
  showCents: boolean = false
): ((num: number) => string) => {
  const { c } = useI18n();
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();

  return useCallback(
    (num): string => {
      const formattedTotal = formatNumToAmount({
        num,
        showCents,
        numberOfDecimalPlaces
      });
      const currencySign = c.formatCurrencySymbol(currency);
      return currencySign
        ? `${formattedTotal} ${currencySign}`
        : formattedTotal;
    },
    [showCents, numberOfDecimalPlaces, c, currency]
  );
};
