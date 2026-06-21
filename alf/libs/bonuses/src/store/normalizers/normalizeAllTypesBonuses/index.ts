import {
  BsBonusType,
  CrmFreeSpinBonusType,
  CrmFundsBonusType,
  CrmRiskFreeBonusType
} from '../../../types';
import { normalizeBsBonus } from '../normalizeBsBonus';

type BonusUnion =
  | CrmFundsBonusType
  | CrmRiskFreeBonusType
  | CrmFreeSpinBonusType
  | BsBonusType;

type BonusTypeMap = {
  crm_funds: CrmFundsBonusType;
  crm_risk_free: CrmRiskFreeBonusType;
  crm_free_spins: CrmFreeSpinBonusType;
};

type CrmBonusTypeKeys = 'crm_funds' | 'crm_risk_free' | 'crm_free_spins';

export const normalizeAllTypesBonuses = ({
  bonuses,
  currency
}: {
  bonuses: {
    type:
      | 'crm_funds'
      | 'crm_risk_free'
      | 'crm_free_spins'
      | 'bs_pwb'
      | 'bs_pws';
    data: BonusUnion;
    currency: string;
  }[];
  currency: string;
}) =>
  bonuses.map(({ type, data }) => {
    if (
      data.typeCheckingBonusType === 'bs' &&
      (type === 'bs_pwb' || type === 'bs_pws')
    ) {
      return normalizeBsBonus({ ...data, fullBonusType: type }, currency);
    }

    return {
      ...data,
      fullBonusType: type
    } as BonusTypeMap[Extract<typeof type, CrmBonusTypeKeys>];
  });
