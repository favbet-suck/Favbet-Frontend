import { get, isNumber, isString } from 'lodash-es';
import { useSiteSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useGetCurrencySymbol } from '../useGetCurrencySymbol';

type ConvertedAmount = {
  amounts: string[];
  currency: string;
};

type GetConvertedAmountParams = {
  amount: string | number;
  additionalFormatting?: boolean;
  currency: string;
  noFormattedAmount?: number | string;
};

type UseCurrencyConvertationResult = {
  convertationEnabled: boolean;
  getConvertedAmount: (params: GetConvertedAmountParams) => ConvertedAmount;
  currency: string;
};

export const useCurrencyConvertation = (): UseCurrencyConvertationResult => {
  const { otherSettings } = useSiteSettings();
  const { c } = useI18n();
  const getCurrencySymbol = useGetCurrencySymbol();

  const convertationEnabled = get(
    otherSettings,
    'currencyConvertationInfo.enabled',
    false
  );
  const rate = get(otherSettings, 'currencyConvertationInfo.rate', 1);
  const convertationCurrency = get(
    otherSettings,
    'currencyConvertationInfo.name',
    ''
  );

  const conversions = get(
    otherSettings,
    'currencyConvertationInfo.convertations',
    {}
  );

  const getConvertedAmount = ({
    amount,
    additionalFormatting,
    currency,
    noFormattedAmount
  }: GetConvertedAmountParams): ConvertedAmount => {
    const cur = String(currency).trim();
    const conversionRate = conversions[cur]?.rate || rate;
    const conversionCurrency = conversions[cur]?.to || convertationCurrency;
    const currencySymbol = getCurrencySymbol(conversionCurrency);

    if (isString(amount)) {
      const amounts = amount.split('/');
      return {
        amounts: amounts.map((i) => {
          const formattedAmount =
            amounts.length === 1
              ? Number(noFormattedAmount) || c.toNumber(i)
              : c.toNumber(i);
          if (isNumber(formattedAmount)) {
            const convertedAmount =
              Math.round((formattedAmount / conversionRate) * 100) / 100;

            return `${
              additionalFormatting
                ? c.formatCurrency(convertedAmount)
                : convertedAmount
            }`;
          }
          return i;
        }),
        currency: currencySymbol
      };
    }
    return { amounts: [`0 `], currency: currencySymbol };
  };

  return {
    convertationEnabled,
    getConvertedAmount,
    currency: getCurrencySymbol(convertationCurrency)
  };
};
