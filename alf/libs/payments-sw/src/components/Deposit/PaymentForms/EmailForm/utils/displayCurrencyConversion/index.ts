type DisplayCurrencyConvertationArgs = {
  baseCurrency: string;
  currency: string;
  enabled: boolean;
  amount: number | string;
};

export const displayCurrencyConvertation = ({
  baseCurrency,
  currency,
  enabled,
  amount
}: DisplayCurrencyConvertationArgs): string =>
  `${baseCurrency}${enabled ? ` | ${amount} ${currency}` : ''}`;
