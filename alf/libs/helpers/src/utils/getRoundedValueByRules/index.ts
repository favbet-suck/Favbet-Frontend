type RoundingRule = {
  limit: number;
  step: number;
};

const ROUNDING_RULES: RoundingRule[] = [
  { limit: 10, step: 1 },
  { limit: 100, step: 5 },
  { limit: 1000, step: 10 },
  { limit: 10000, step: 100 }
];

export const getRoundedValueByRules = (
  rawAmount: number,
  roundRules: RoundingRule[] = ROUNDING_RULES
) => {
  for (const { limit, step } of roundRules) {
    if (rawAmount < limit) {
      return Math.ceil(rawAmount / step) * step;
    }
  }

  const thousands = Number((rawAmount / 1000).toFixed(1));
  return thousands * 1000;
};
