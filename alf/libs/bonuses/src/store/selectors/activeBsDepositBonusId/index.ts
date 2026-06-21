import { isUndefined } from 'lodash-es';
import { propOr } from 'ramda';
import { BsDepositWithdrawBonusType } from '../../../types';
import { useBonusesStore } from '../../store';

const selectActiveBsDepositBonusId = () => propOr([], 'bsDepositBonuses');
export const useActiveBsDepositBonusId = (): number | null => {
  const bsDepositBonuses = useBonusesStore<BsDepositWithdrawBonusType[]>(
    selectActiveBsDepositBonusId()
  );

  return (
    bsDepositBonuses?.find(
      ({ isSelectedDeposit, bonusId }) =>
        isSelectedDeposit && !isUndefined(bonusId)
    )?.bonusId || null
  );
};
