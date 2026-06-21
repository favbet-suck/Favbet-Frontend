import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';

interface WalletAccount {
  accountName: string;
  balance: string;
  creationDt: string;
  currency: string;
}

export const useCryptoWalletsOrder = (
  walletsList: WalletAccount[] | string[]
) => {
  const { crypto = {} } = useOtherSettings();
  const { wallets = [], fiatCurrencies = [] } = crypto;

  return useMemo(() => {
    const orderMap = [...wallets, ...fiatCurrencies].reduce<
      Record<string, number>
    >((acc, wallet, index) => {
      acc[wallet.currency] = index;
      return acc;
    }, {});

    const filteredAndSortedWallets = [...walletsList]
      .filter((item) => {
        const currency = typeof item === 'string' ? item : item.currency;
        return currency in orderMap;
      })
      .sort((a, b) => {
        const aCurrency = typeof a === 'string' ? a : a.currency;
        const bCurrency = typeof b === 'string' ? b : b.currency;

        return orderMap[aCurrency] - orderMap[bCurrency];
      });

    return filteredAndSortedWallets;
  }, [walletsList, wallets]);
};
