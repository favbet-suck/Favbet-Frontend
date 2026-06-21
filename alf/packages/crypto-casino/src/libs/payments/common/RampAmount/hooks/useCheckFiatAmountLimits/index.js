import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useI18n } from '@namespace/i18n';
import { STORE_PROPS } from '@namespace/payments-sw';
import {
  paymentsActions,
  usePaymentsStore
} from '@namespace/payments-sw/src/store';
import { normalizeAmount } from '../../../../utils';
import { useLoadCurrencyQuotes } from '../useLoadCurrencyQuotes';

const { SET_CRYPTO_LIMITS } = paymentsActions;

const VALID_AMOUNT_PATTERN = /^\d*\.?\d+$/;

export const useCheckFiatAmountLimits = (
  currencyFieldName,
  cryptoCurrencyFieldName,
  currencyAmountFieldName
) => {
  const { getQuotes, isLoading } = useLoadCurrencyQuotes();
  const { watch } = useFormContext();
  const fiatCurrency = watch(currencyFieldName);
  const fiatCurrencyAmount = watch(currencyAmountFieldName);
  const cryptoCurrency = watch(cryptoCurrencyFieldName);

  const { t } = useI18n();
  const limits = usePaymentsStore(STORE_PROPS.CRYPTO_LIMITS) || {};
  const rates = limits.rates || [];

  const isOutOfLimits = rates.length && rates.every((rate) => !rate.isInLimits);
  // take the highest minFiatAmount between all rates items and the lowest maxFiatAmount
  const min =
    Boolean(rates.length) &&
    Math.min(...rates.map((rate) => parseFloat(rate.minFiatAmount)));
  const max =
    Boolean(rates.length) &&
    Math.max(...rates.map((rate) => parseFloat(rate.maxFiatAmount)));

  const [fiatAmountValue, setFiatAmountValue] = useState(null);
  const normalizedAmount = normalizeAmount(fiatAmountValue);
  const isFiatBelowLimit = min && normalizedAmount < min;
  const isFiatAboveLimit = max && normalizedAmount > max;
  const customFiatError =
    (isFiatBelowLimit &&
      t(`web.deposit.form.minAmount`, [min, fiatCurrency])) ||
    (isFiatAboveLimit && t('web.deposit.form.maxAmount', [max, fiatCurrency]));
  const showFiatError =
    customFiatError &&
    (((isOutOfLimits || isFiatBelowLimit) && min) || (isFiatAboveLimit && max));
  const fiatLimitsError = showFiatError ? customFiatError : '';

  useEffect(() => {
    const normalizedAmountString = String(fiatAmountValue).replace(',', '.');
    const isValidFormat = VALID_AMOUNT_PATTERN.test(
      normalizedAmountString.trim()
    );
    const parsedAmount = parseFloat(normalizedAmountString);
    const isValidForConversion =
      fiatCurrency &&
      cryptoCurrency &&
      isValidFormat &&
      !Number.isNaN(Number(parsedAmount));
    const fetchCurrencyQuote = async () => {
      await getQuotes({
        fiatCurrency,
        cryptoCurrency,
        amount: fiatAmountValue
      });
    };
    if (isValidForConversion) {
      fetchCurrencyQuote();
    }
  }, [cryptoCurrency, fiatAmountValue, fiatCurrency]);

  useEffect(() => {
    if (!fiatCurrencyAmount && Boolean(rates.length)) {
      SET_CRYPTO_LIMITS(null);
      setFiatAmountValue(null);
    }
  }, [fiatCurrencyAmount, rates.length]);

  return {
    fiatLimitsError,
    setFiatAmount: setFiatAmountValue,
    isLoadingLimits: isLoading
  };
};
