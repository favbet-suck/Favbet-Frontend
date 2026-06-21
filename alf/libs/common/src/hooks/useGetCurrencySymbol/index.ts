import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

type GetCurrencySymbolFn = (currency?: string) => string;

export const useGetCurrencySymbol = () => {
  const { c } = useI18n();
  const { isDisplayCurrencySymbol = false } = useOtherSettings();

  return useCallback<GetCurrencySymbolFn>(
    (currency = '') =>
      isDisplayCurrencySymbol ? c.formatCurrencySymbol(currency) : currency,
    [c, isDisplayCurrencySymbol]
  );
};
