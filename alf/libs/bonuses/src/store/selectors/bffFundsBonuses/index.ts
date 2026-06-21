import { propOr } from 'ramda';
import { BFF_BONUS_SECTIONS } from '../../../constants';
import {
  NormalizedBsBonusType,
  StoredBffBonusesStructureType
} from '../../../types';
import { useBonusesStore } from '../../store';

const selectAllTypesBonuses = () => propOr({}, 'bffBonuses');

export const useBffFundsBonuses = () => {
  const bffBonuses = useBonusesStore<
    StoredBffBonusesStructureType<NormalizedBsBonusType>
  >(selectAllTypesBonuses());
  const { sections, data } = bffBonuses;
  const { ids } = sections?.[BFF_BONUS_SECTIONS.FUNDS];

  return ids.map((id) => data[id]);
};
