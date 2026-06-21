import {
  BET_TYPES,
  NEW_PRESET_COEFFICIENTS,
  PRESET_COEFFICIENTS
} from '@namespace/bets/src/constants';

export const getPossibleBets = (
  minBet,
  isNewPresetCoefs = false,
  fastBetAmounts = [],
  type
) => {
  if (fastBetAmounts?.length) {
    return fastBetAmounts;
  }
  // FEP-1053 - only for AZ, change logic for quick amount in betslip
  if (isNewPresetCoefs) {
    if (type === BET_TYPES.SYSTEM) {
      return NEW_PRESET_COEFFICIENTS;
    }
    return NEW_PRESET_COEFFICIENTS.map((n) => n * Math.ceil(minBet));
  }

  // const ratio = Math.ceil(minBet * 2);
  // const calculateBet = (n) => (n % 5 === 0 ? n : Math.ceil(n / 5) * 5);

  // return PRESET_COEFFICIENTS.map((n) => n * ratio).map(calculateBet);

  return PRESET_COEFFICIENTS;
};
