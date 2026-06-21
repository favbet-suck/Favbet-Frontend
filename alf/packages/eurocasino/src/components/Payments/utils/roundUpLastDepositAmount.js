/**
 * Rounds up the last deposit amount to the nearest hundred.
 * 301 -> 400
 * 350 -> 400
 * 366.55 -> 400
 * 1280 -> 1300
 * 100 -> 100 (no change)
 * 500 -> 500 (no change)
 */

export const roundUpLastDepositAmount = (amount) => {
  if (!amount) {
    return amount;
  }

  const numAmount = Number(amount);
  const remainder = numAmount % 100;

  if (remainder === 0) {
    return numAmount;
  }

  return Math.ceil(numAmount / 100) * 100;
};
