import { pathOr } from 'ramda';
import { useUserStore } from '../../../store';

export const selectBettingCurrency = (defaultCurrency = '') =>
  pathOr(defaultCurrency, ['userOptions', 'bettingCurrency']);

export const useBettingCurrency = (defaultCurrency) =>
  useUserStore(selectBettingCurrency(defaultCurrency));
