import { bonusSystemStates } from '../../../constants';
import { BsBonusType } from '../../../types';
import { normalizeBsBonus } from '../normalizeBsBonus';

export const normalizeBsBonusesList = (
  bonuses: BsBonusType[],
  currency: string,
  filterBonusesByCurrency: boolean = true
) =>
  bonuses
    .filter(
      ({ status, currency: responseCurrency }) =>
        status !== bonusSystemStates.CANCELED_BY_MANAGER &&
        (!filterBonusesByCurrency || responseCurrency.currency === currency)
    )
    .map((bonus) => normalizeBsBonus(bonus, currency));
