import { useCallback, useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { PAYMENT_TYPES, paymentsActions } from '@namespace/payments-sw';
import { useSearchParams } from '@namespace/router';
import { WALLET_TYPE } from '@namespace/user';
import { useBettingCurrency, userActions } from '@namespace/user/src/store';
import { FIAT_IDS } from '../../constants';
import { useAvailableCurrency } from '../useAvailableCurrency';
import { useDefaultFiatCurrency } from '../useDefaultFiatCurrency';

const { SET_ACTIVE_SERVICE } = paymentsActions;
const { SET_FIAT_CURRENCY } = userActions;
const CURRENCY_FIELD_NAME = 'fiatCurrency';

export const useRampFiatSelectedCurrency = ({ paymentType }) => {
  const { availableCurrency } = useAvailableCurrency(paymentType);
  const bettingCurrency = useBettingCurrency();
  const defaultFiatCurrencyByCountry = useDefaultFiatCurrency(paymentType);
  const searchParams = useSearchParams();
  const { watch, setValue } = useFormContext();

  const isFiatDeposit = paymentType === PAYMENT_TYPES.DEPOSIT_FIAT;
  const selectedCurrency = watch(CURRENCY_FIELD_NAME);
  const bonusCurrency = searchParams?.bonusCurrency || '';

  const isCurrencyAvailable = useCallback((currency, currencyList) => {
    return currencyList?.some((item) => item.currency === currency) ?? false;
  }, []);

  const setFiatCurrency = useCallback((currency) => {
    SET_FIAT_CURRENCY({
      walletType: WALLET_TYPE.FIAT,
      currency
    });
  }, []);

  const setActiveServiceForCurrency = useCallback(
    (currency) => {
      if (!currency || !FIAT_IDS[currency]) {
        return;
      }

      const serviceId = FIAT_IDS[currency];
      if (serviceId) {
        SET_ACTIVE_SERVICE(serviceId);
      } else {
        console.warn('No serviceId found for currency:', currency);
      }
    },
    [SET_ACTIVE_SERVICE]
  );

  // Calculate default currency
  const defaultFiatCurrency = useMemo(() => {
    // Priority 1: Bonus currency from URL params
    if (
      bonusCurrency &&
      isCurrencyAvailable(bonusCurrency, availableCurrency)
    ) {
      return bonusCurrency;
    }

    if (defaultFiatCurrencyByCountry) {
      return defaultFiatCurrencyByCountry;
    }

    // Priority 2: Betting currency if available
    if (isCurrencyAvailable(bettingCurrency, availableCurrency)) {
      return bettingCurrency;
    }

    // Priority 3: First available currency
    return availableCurrency?.[0]?.currency ?? '';
  }, [
    bonusCurrency,
    bettingCurrency,
    availableCurrency,
    isCurrencyAvailable,
    defaultFiatCurrencyByCountry
  ]);

  // Currency selection handler
  const selectCurrency = useCallback(
    async (currency) => {
      if (!currency) {
        return;
      }

      setValue(CURRENCY_FIELD_NAME, currency);
      setActiveServiceForCurrency(currency);

      if (isFiatDeposit && currency !== bettingCurrency) {
        try {
          await setFiatCurrency(currency);
        } catch (error) {
          console.error('Failed to update betting currency:', error);
        }
      }
    },
    [
      setValue,
      setActiveServiceForCurrency,
      isFiatDeposit,
      bettingCurrency,
      setFiatCurrency
    ]
  );

  useEffect(() => {
    if (
      (!selectedCurrency && defaultFiatCurrency) ||
      (selectedCurrency &&
        [PAYMENT_TYPES.DEPOSIT_FIAT, PAYMENT_TYPES.WITHDRAW_FIAT].includes(
          paymentType
        ) &&
        !isCurrencyAvailable(selectedCurrency, availableCurrency))
    ) {
      selectCurrency(defaultFiatCurrency);
    }
  }, [
    selectedCurrency,
    defaultFiatCurrency,
    selectCurrency,
    availableCurrency,
    isCurrencyAvailable
  ]);

  return {
    selectedCurrency,
    selectCurrency,
    defaultFiatCurrency,
    availableCurrency
  };
};
