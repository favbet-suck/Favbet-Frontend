import { useUserStore } from '../../store';

export const useFetchingWallets = () =>
  useUserStore(['isWalletCurrencyLoading', 'isBettingCurrencyLoading']);
