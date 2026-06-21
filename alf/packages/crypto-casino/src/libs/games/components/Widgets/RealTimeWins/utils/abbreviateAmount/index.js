import { find } from 'lodash-es';

const ABBREVIATION_CONFIGS = [
  { threshold: 1000000, divisor: 1000000, suffix: 'M', decimals: 2 },
  { threshold: 100000, divisor: 1000, suffix: 'K', decimals: 1 }
];

const formatValue = (value, decimals) =>
  value.toFixed(decimals).replace(/\.?0+$/, '');

export const abbreviateAmount = (amount) => {
  const config = find(
    ABBREVIATION_CONFIGS,
    ({ threshold }) => amount >= threshold
  );

  if (!config) {
    return amount.toString();
  }

  const value = amount / config.divisor;
  const formatted = formatValue(value, config.decimals);

  return `${formatted}${config.suffix}`;
};
