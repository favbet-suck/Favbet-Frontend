import { path } from 'ramda';
import { useUserStore } from '../../../store';

export const selectActiveCurrency = () =>
  path<string>(['activeWallet', 'currency']);

export const useActiveCurrency = () => useUserStore(selectActiveCurrency());
