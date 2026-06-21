import { useMemo } from 'react';
import { BonusesStateType } from '../../../types';
import { useBonusesStore } from '../../store';

const selectFreeSpinBonusesState = (state: BonusesStateType) => ({
  isUpdateFreeSpinBonusList: state.isUpdateFreeSpinBonusList,
  freeSpinBonuses: state.freeSpinBonuses
});

export const useFreeSpinBonuses = () => {
  const { isUpdateFreeSpinBonusList, freeSpinBonuses } = useBonusesStore(
    selectFreeSpinBonusesState
  );
  const { data } = freeSpinBonuses;

  const bonusesList = useMemo(() => Object.values(data), [data]);

  return {
    bonusesList,
    isUpdateFreeSpinBonusList
  };
};
