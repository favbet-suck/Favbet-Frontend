export const roundingNumberToCharacter = (
  value: number | string,
  symbolsAfterDot = 2
): string => {
  // don't change it on toFixed, because we should not allow the user to enter more symbols after commas
  // than a "symbolsAfterDot", immediately after onChange
  const [integerPart, decimalPart] = String(value).split('.');

  let roundedDecimalPart = '';
  if (decimalPart) {
    roundedDecimalPart = `.${decimalPart.slice(0, symbolsAfterDot)}`;
  }

  return `${integerPart}${roundedDecimalPart}`;
};
