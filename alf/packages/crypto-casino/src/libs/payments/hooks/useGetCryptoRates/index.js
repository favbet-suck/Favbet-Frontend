import { useCallback, useState } from 'react';
import { identity, pickBy } from 'lodash-es';
import { asyncAttempt } from '@namespace/helpers';
import { getCurrencyQuote } from '../../api';

export const useGetCryptoRates = () => {
  const [quotesInfo, setQuotesInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getQuotes = useCallback(
    async (params) => {
      if (isLoading) {
        return;
      }
      const payload = pickBy(params, identity);
      setIsLoading(true);
      const [error, result] = await asyncAttempt(getCurrencyQuote, payload);
      setIsLoading(false);
      if (error) {
        console.error('Error loading crypto rate:', error);
        setQuotesInfo(null);
      } else {
        setQuotesInfo(result);
      }
    },
    [isLoading]
  );

  return { isLoading, getQuotes, quotesInfo, setQuotesInfo };
};
