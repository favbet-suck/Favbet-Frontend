import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';

export const useSortCurrenciesByWalletsSettings = (
  array,
  fieldName = 'currency'
) => {
  const { crypto = {} } = useOtherSettings();
  const { wallets = [] } = crypto;

  return useMemo(() => {
    const walletsCurrencies = wallets.map(({ currency }) => currency);

    return array
      .slice()
      .sort(
        (a, b) =>
          walletsCurrencies.indexOf(a[fieldName]) -
          walletsCurrencies.indexOf(b[fieldName])
      );
  }, [array, fieldName, wallets]);
};
