import { useMemo } from 'react';
import {
  BonusesStateType,
  CrmRiskFreeBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { useBonusesStore } from '../../store';

const selectRiskFreeBonusesState = (
  state: BonusesStateType
): StoredBonusesStructureType<CrmRiskFreeBonusType> => state.riskFreeBonuses;

export const useRiskFreeBonuses = () => {
  const riskFreeBonuses = useBonusesStore(selectRiskFreeBonusesState);
  const { data } = riskFreeBonuses;

  const bonusesList = useMemo(() => Object.values(data), [data]);

  return bonusesList;
};
