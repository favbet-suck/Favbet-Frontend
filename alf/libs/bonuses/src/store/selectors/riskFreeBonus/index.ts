import { propOr } from 'ramda';
import { useI18n } from '@namespace/i18n';
import {
  CrmRiskFreeBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { normalizeRiskFreeBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useBffBonusesData } from '../bffBonuses';

const selectRiskFreeBonuses = () => propOr({}, 'riskFreeBonuses');
const selectRiskFreeBonusesHistory = () => propOr({}, 'riskFreeBonusesHistory');
const selectBonusDetails = () => propOr({}, 'bonusDetails');

export const useRiskFreeBonus = (bonusId?: number) => {
  const riskFreeBonuses = useBonusesStore<
    StoredBonusesStructureType<CrmRiskFreeBonusType>
  >(selectRiskFreeBonuses());
  const riskFreeBonusesHistory = useBonusesStore<
    StoredBonusesStructureType<CrmRiskFreeBonusType>
  >(selectRiskFreeBonusesHistory());
  const bonusDetails =
    useBonusesStore<CrmRiskFreeBonusType>(selectBonusDetails());
  const bffBonusesData = useBffBonusesData<CrmRiskFreeBonusType>();
  const { data: bonusesData } = riskFreeBonuses;
  const { data: bonusesHistoryData } = riskFreeBonusesHistory;
  const { t, f } = useI18n();

  const bonusData: CrmRiskFreeBonusType = bonusId
    ? {
        ...bonusesData,
        ...bonusesHistoryData,
        ...bffBonusesData // should be here for finding riskfree bonus when all bonuses in single list
      }[bonusId]
    : bonusDetails;

  return normalizeRiskFreeBonusDetails({ bonusData, f, t });
};
