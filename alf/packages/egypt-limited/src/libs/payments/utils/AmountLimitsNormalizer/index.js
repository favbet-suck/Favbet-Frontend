export const normalizeAmountLimits = (min, max) => ({
  min: Math.ceil(min),
  max: Math.floor(max)
});
