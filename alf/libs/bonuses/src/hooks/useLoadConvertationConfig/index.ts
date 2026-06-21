import { useEffect, useState } from 'react';
import { getUserCryptoRate } from '@namespace/user';
import { BONUS_FIELDS_TO_CONVERT } from '../../constants';
import { bonusesActions } from '../../store';
import { BonusConvertationConfigType } from '../../types';

const { SET_CONVERTATION_CONFIG } = bonusesActions;

export const useLoadConvertationConfig = (preventExecution = false) => {
  const [isError, setIsError] = useState(false);
  const [rates, setRates] = useState<BonusConvertationConfigType['rates']>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (preventExecution) {
      return;
    }
    SET_CONVERTATION_CONFIG({
      currency: 'EUR',
      isLoaded,
      isError,
      rates,
      fieldsToConvert: BONUS_FIELDS_TO_CONVERT
    });
  }, [isError, isLoaded, preventExecution, rates]);

  useEffect(() => {
    if (preventExecution) {
      return;
    }
    const fetchRatesByEUR = async () => {
      try {
        const { data } = await getUserCryptoRate({
          // Add possibility to fetch rates for other currencies?
          currency: 'EUR'
        });

        setRates(data);
        setIsLoaded(true);
      } catch (e) {
        setIsError(true);
        console.error('Failed to fetch EUR crypto rates:', e);
      }
    };

    fetchRatesByEUR();
  }, [preventExecution]);
};
