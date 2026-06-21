import {
  CrmFreeSpinBonusType,
  CrmFundsBonusType,
  CrmRiskFreeBonusType,
  NormalizedBsBonusType
} from '../../../types';

type BonusUnion =
  | CrmFundsBonusType
  | CrmRiskFreeBonusType
  | CrmFreeSpinBonusType
  | NormalizedBsBonusType;

type NormalizedBonusesListGeneric<T extends BonusUnion> = {
  data: Record<number, T>;
  ids: number[];
};

export const normalizeBonusesList = <T extends BonusUnion>(
  bonuses: (
    | CrmFundsBonusType
    | CrmRiskFreeBonusType
    | CrmFreeSpinBonusType
    | NormalizedBsBonusType
  )[]
) =>
  bonuses.reduce<NormalizedBonusesListGeneric<T>>(
    (acc, bonus) => {
      let currentBonusId;
      const { typeCheckingBonusType } = bonus;

      if (typeCheckingBonusType === 'crm_free_spins') {
        currentBonusId = bonus.freespinId;
      } else {
        currentBonusId = bonus.bonusId;
      }

      return {
        data: {
          ...acc.data,
          [currentBonusId]: bonus as T
        },
        ids: [...acc.ids, currentBonusId]
      };
    },
    { data: {}, ids: [] }
  );
