import { propOr } from 'ramda';
import {
  CrmFundsBonusType,
  NormalizedBsBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { useBonusesStore } from '../../store';

const selectBsFundsBonusesHistory = () => propOr({}, 'bsBonusesHistory');
const selectCrmFundsBonusesHistory = () => propOr({}, 'crmFundsBonusesHistory');

export const useFundsBonusesHistory = (): (
  | NormalizedBsBonusType
  | CrmFundsBonusType
)[] => {
  const bsBonusesHistory = useBonusesStore<
    StoredBonusesStructureType<NormalizedBsBonusType>
  >(selectBsFundsBonusesHistory());
  const crmFundsBonusesHistory = useBonusesStore<
    StoredBonusesStructureType<CrmFundsBonusType>
  >(selectCrmFundsBonusesHistory());
  const { data: bsBonusesData, ids: bsBonusesIds } = bsBonusesHistory;
  const { data: crmBonusesData, ids: crmBonusesIds } = crmFundsBonusesHistory;
  const mergedBonusesData = {
    ...bsBonusesData,
    ...crmBonusesData
  };

  return [...bsBonusesIds, ...crmBonusesIds].map((id) => mergedBonusesData[id]);
};
