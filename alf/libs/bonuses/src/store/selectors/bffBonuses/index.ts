import { propOr } from 'ramda';
import { type StoredBffBonusesStructureType } from '../../../types';
import { useBonusesStore } from '../../store';

const selectBffBonuses = () => propOr({}, 'bffBonuses');
const selectBffBonusesHistory = () => propOr({}, 'bffBonusesHistory');

export const useBffBonusesData = <T>() => {
  const bffBonuses =
    useBonusesStore<StoredBffBonusesStructureType<T>>(selectBffBonuses());
  const bffBonusesHistory = useBonusesStore<StoredBffBonusesStructureType<T>>(
    selectBffBonusesHistory()
  );

  const { data: allTypesBonusesData } = bffBonuses;
  const { data: allTypesBonusesHistoryData } = bffBonusesHistory;

  return { ...allTypesBonusesData, ...allTypesBonusesHistoryData };
};
