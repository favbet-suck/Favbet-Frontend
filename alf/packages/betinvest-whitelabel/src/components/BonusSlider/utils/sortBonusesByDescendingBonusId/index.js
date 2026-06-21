import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';

const getDepositRangeForCurrency = (bonus) => {
  const { currency } = bonus.triggerSettings || {};
  const { currency: bonusCurrency } = currency || {};
  return { bonusCurrency };
};

export const sortBonusesByDescendingBonusId = (
  bonuses,
  selectedDepositCurrency
) => {
  return bonuses.sort((bonus1, bonus2) => {
    if (bonus1.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT) {
      return -1;
    }
    if (bonus2.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT) {
      return 1;
    }

    const { bonusCurrency: currencyBonus1 } =
      getDepositRangeForCurrency(bonus1);

    const { bonusCurrency: currencyBonus2 } =
      getDepositRangeForCurrency(bonus2);

    if (
      currencyBonus1 === selectedDepositCurrency &&
      currencyBonus2 !== selectedDepositCurrency
    ) {
      return -1;
    }
    if (
      currencyBonus1 !== selectedDepositCurrency &&
      currencyBonus2 === selectedDepositCurrency
    ) {
      return 1;
    }

    return bonus2.bonusId - bonus1.bonusId;
  });
};
