import { useEffect, useState } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { getRecentCurrencies } from '../../api';

export const useGetRecentCurrencies = () => {
  const [currencies, setCurrencies] = useState([]);

  useEffect(() => {
    const getCurrencies = async () => {
      const [requestError, result] = await asyncAttempt(getRecentCurrencies);
      if (requestError) {
        return console.error(requestError);
      }

      return setCurrencies(result.data || []);
    };

    getCurrencies();
  }, []);

  return currencies;
};
