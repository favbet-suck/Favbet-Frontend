import { propOr } from 'ramda';
import {
  CrmFundsBonusType,
  NormalizedBsBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { useBonusesStore } from '../../store';

const selectBsFundsBonuses = () => propOr({}, 'bsBonuses');
const selectCrmFundsBonuses = () => propOr({}, 'crmFundsBonuses');

export const useFundsBonuses = (): (
  | NormalizedBsBonusType
  | CrmFundsBonusType
)[] => {
  const bsBonuses = useBonusesStore<
    StoredBonusesStructureType<NormalizedBsBonusType>
  >(selectBsFundsBonuses());
  const crmFundsBonuses = useBonusesStore<
    StoredBonusesStructureType<CrmFundsBonusType>
  >(selectCrmFundsBonuses());
  const { data: bsBonusesData, ids: bsBonusesIds } = bsBonuses;
  const { data: crmBonusesData, ids: crmBonusesIds } = crmFundsBonuses;
  const mergedBonusesData = {
    ...bsBonusesData,
    ...crmBonusesData
  };

  return [...bsBonusesIds, ...crmBonusesIds].map((id) => mergedBonusesData[id]);
};
