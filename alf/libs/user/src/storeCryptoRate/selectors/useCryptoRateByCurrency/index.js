import { prop } from 'ramda';
import { createSelector } from 'reselect';
import { useCryptoRateSelector } from '../../store';

export const selectRateByCurrency = (currency) => {
  return createSelector(
    prop('cryptoRate'),
    (cryptoRate) => cryptoRate[currency]
  );
};

export const useCryptoRateByCurrency = (currency) =>
  useCryptoRateSelector(() => selectRateByCurrency(currency), '');
