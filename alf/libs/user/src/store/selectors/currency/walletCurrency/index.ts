import { pathOr } from 'ramda';
import { useUserStore } from '../../../store';

export const selectWalletCurrency = () =>
  pathOr('', ['userOptions', 'walletCurrency']);

export const useWalletCurrency = () => useUserStore(selectWalletCurrency());
