import { path, prop } from 'ramda';
import { createSelector } from 'reselect';
import { shallow } from 'zustand/shallow';
import { CRYPTO_WALLET_TYPE } from '../../../constants';
import { useTestWalletFilter } from '../../../hooks/useTestWalletFilter';
import { useUserSelector, useUserStore } from '../../store';

export const selectCryptoWallets = (targetCurrency) =>
  createSelector(
    path(['userOptions', 'walletCurrency']),
    prop('feWallets'),
    (walletCurrency, feWallets = []) => {
      const currency = targetCurrency || walletCurrency;

      const realUserWallets = feWallets.filter(
        (wallet) => wallet.accountName === CRYPTO_WALLET_TYPE.REAL
      );

      const baseBalance =
        feWallets.find(
          (wallet) =>
            wallet.accountName === CRYPTO_WALLET_TYPE.REAL &&
            wallet.currency === currency
        )?.balance || 0;

      const bonusBalance =
        feWallets.find(
          (wallet) =>
            wallet.accountName === CRYPTO_WALLET_TYPE.PRE_WAGER_BONUS &&
            wallet.currency === currency
        )?.balance || 0;

      return {
        baseBalance,
        bonusBalance,
        realUserWallets
      };
    }
  );

export const useCryptoWallets = (targetCurrency) => {
  const userId = useUserStore('id');
  const { filterTestWallets } = useTestWalletFilter({ userId });

  const { baseBalance, bonusBalance, realUserWallets } = useUserSelector(
    selectCryptoWallets,
    [targetCurrency],
    shallow
  );

  return {
    baseBalance,
    bonusBalance,
    realUserWallets: filterTestWallets(realUserWallets)
  };
};
