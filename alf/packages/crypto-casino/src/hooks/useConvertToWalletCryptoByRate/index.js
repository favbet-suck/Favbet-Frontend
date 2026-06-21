import { isFiatCurrency } from '@namespace/bonuses';
import { useCryptoRateStore } from '@namespace/user';
import { useGetCurrentCurrency } from '@namespace/user/src/store';

export const useConvertToWalletCryptoByRate = (currency, accuracy = 8) => {
  const { cryptoRate = {} } = useCryptoRateStore();
  const selectedCurrency = useGetCurrentCurrency();

  return {
    getConvertedValue: (amountToConvert) => {
      const amount = (
        amountToConvert * cryptoRate[currency || selectedCurrency]
      ).toFixed(isFiatCurrency(currency || selectedCurrency) ? 2 : accuracy);

      return amount;
    },
    currency: selectedCurrency
  };
};
