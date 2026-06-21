export const replaceNumbersForDecimal = (
  value: string,
  numberOfDecimalPlaces = 2
) =>
  value.match(new RegExp(`^\\d*(\\.|,)?\\d{0,${numberOfDecimalPlaces}}?$`))
    ? value.replace(/,/, '.')
    : undefined;
