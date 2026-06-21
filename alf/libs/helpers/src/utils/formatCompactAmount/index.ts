export const formatCompactAmount = (
  value: string | number,
  locale: string = 'en-US'
) => {
  if (typeof value !== 'number') {
    return String(value);
  }

  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(value);
};
