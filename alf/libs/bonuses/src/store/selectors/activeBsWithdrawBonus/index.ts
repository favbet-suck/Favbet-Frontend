import { propOr } from 'ramda';
import { BsDepositWithdrawBonusType } from '../../../types';
import { useBonusesStore } from '../../store';

const selectActiveBsWithdrawBonus = () => propOr([], 'bsWithdrawBonuses');

export const useActiveBsWithdrawBonus = (): BsDepositWithdrawBonusType => {
  const bsWithdrawBonuses = useBonusesStore<BsDepositWithdrawBonusType[]>(
    selectActiveBsWithdrawBonus()
  );

  return bsWithdrawBonuses[0];
};
