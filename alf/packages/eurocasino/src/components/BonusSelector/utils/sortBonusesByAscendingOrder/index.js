import { getDepositRangeForCurrency } from '../getDepositRangeForCurrency';

export const sortBonusesByAscendingOrder = (bonuses, userCurrency) => {
  return bonuses.sort((bonus1, bonus2) => {
    const {
      minDeposit: minDepositBonus1 = 0,
      maxDeposit: maxDepositBonus1 = 0
    } = getDepositRangeForCurrency(bonus1, userCurrency);
    const {
      minDeposit: minDepositBonus2 = 0,
      maxDeposit: maxDepositBonus2 = 0
    } = getDepositRangeForCurrency(bonus2, userCurrency);

    if (minDepositBonus1 !== minDepositBonus2) {
      return minDepositBonus1 - minDepositBonus2;
    }

    return maxDepositBonus1 - maxDepositBonus2;
  });
};
