type FormatCurrencyWithConversionArgs = {
  currency?: string;
  convertationEnabled?: boolean;
  convertedAmount?: string;
  convertedCurrency?: string;
};

export const formatCurrencyWithConversion = ({
  currency = '',
  convertationEnabled,
  convertedAmount,
  convertedCurrency
}: FormatCurrencyWithConversionArgs) => {
  const hasConversion = Boolean(
    convertationEnabled && convertedAmount && convertedCurrency
  );

  const conversionText = hasConversion
    ? ` | ${convertedAmount} ${convertedCurrency}`
    : '';

  return `${currency}${conversionText}`;
};
