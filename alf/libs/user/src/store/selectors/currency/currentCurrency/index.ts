import { useUserStore } from '../../../store';
import type { UserState } from '../../../types';
import { selectActiveCurrency } from '../activeCurrency';
import { selectWalletCurrency } from '../walletCurrency';

export const selectGetCurrentCurrency = () => (state: UserState) =>
  selectWalletCurrency()(state) || selectActiveCurrency()(state);

export const useGetCurrentCurrency = () =>
  useUserStore(selectGetCurrentCurrency());
