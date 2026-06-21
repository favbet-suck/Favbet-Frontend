import { useOtherSettings } from '@namespace/cms';

export const DEFAULT_STEP_CONFIG = [
  { min: 10, max: 50, step: 5 },
  { min: 50, max: 100, step: 10 },
  { min: 100, max: 200, step: 25 },
  { min: 200, max: 500, step: 50 },
  { min: 500, max: 1000, step: 100 },
  { min: 1000, max: 2000, step: 250 },
  { min: 2000, max: 5000, step: 500 },
  { min: 5000, max: 10000, step: 1000 },
  { min: 10000, max: Infinity, step: 2500 }
];

// Finds the step configuration range that contains the given amount.
const findRangeForAmount = (amount, stepConfig) => {
  const numericAmount = amount || 0;

  return stepConfig.find(
    (config) =>
      numericAmount >= config.min &&
      (config.max === Infinity || numericAmount < config.max)
  );
};

// Gets the step value for a given amount based on the step configuration.
const getStepByAmount = (amount, stepConfig) => {
  const matchingRange = findRangeForAmount(amount, stepConfig);

  if (matchingRange) {
    return matchingRange.step;
  }

  const numericAmount = amount || 0;
  const firstRange = stepConfig[0];
  const lastRange = stepConfig[stepConfig.length - 1];

  // If amount is below all ranges, use the first range's step
  if (numericAmount < firstRange.min) {
    return firstRange.step;
  }

  // If amount is above all ranges, use the last range's step
  return lastRange.step;
};

// Gets the step to use when decrementing from a given amount.
// Special handling: if at the start of a range, use the previous range's step.
const getDecrementStep = (amount, stepConfig) => {
  const currentRange = findRangeForAmount(amount, stepConfig);

  if (!currentRange) {
    return getStepByAmount(amount, stepConfig);
  }

  const isAtRangeStart = amount === currentRange.min;
  const hasPreviousRange = currentRange.min > 0;

  if (isAtRangeStart && hasPreviousRange) {
    // Find the previous range where max equals current range's min
    const previousRange = stepConfig.find(
      (config) => config.max === currentRange.min
    );

    return previousRange ? previousRange.step : currentRange.step;
  }

  return currentRange.step;
};

// Calculates the next amount when incrementing.
const calculateIncrementedAmount = (currentAmount, minLimit, stepConfig) => {
  if (currentAmount < minLimit) {
    return minLimit;
  }

  const step = getStepByAmount(currentAmount, stepConfig);
  return currentAmount + step;
};

// Calculates the next amount when decrementing.
const calculateDecrementedAmount = (currentAmount, minLimit, stepConfig) => {
  const baseAmount = Math.max(currentAmount, minLimit);
  const step = getDecrementStep(baseAmount, stepConfig);
  return currentAmount - step;
};

// Clamps a value between min and max limits.
const clampAmount = (value, minLimit, maxLimit) => {
  return Math.min(maxLimit, Math.max(minLimit, value));
};

export const roundToCents = (value) => {
  return Math.round(value * 100) / 100;
};

export const useAmountButtons = ({ getCurrentAmount, min, max, setValue }) => {
  const { depositFieldStepConfig = DEFAULT_STEP_CONFIG } = useOtherSettings();

  const minLimit = min || 0;
  const maxLimit = max || Infinity;

  const handleAmountButtonsChange = (increment) => {
    const currentAmount = Number(getCurrentAmount()) || 0;

    const nextAmount = increment
      ? calculateIncrementedAmount(
          currentAmount,
          minLimit,
          depositFieldStepConfig
        )
      : calculateDecrementedAmount(
          currentAmount,
          minLimit,
          depositFieldStepConfig
        );

    const clampedAmount = clampAmount(nextAmount, minLimit, maxLimit);
    const roundedAmount = roundToCents(clampedAmount);

    setValue(roundedAmount);
  };

  const numericAmount = Number(getCurrentAmount()) || 0;
  const isDecreaseDisabled = numericAmount <= minLimit;
  const isIncreaseDisabled = numericAmount >= maxLimit;

  return {
    handleAmountButtonsChange,
    isDecreaseDisabled,
    isIncreaseDisabled
  };
};
