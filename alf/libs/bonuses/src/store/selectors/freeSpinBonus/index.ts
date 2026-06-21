import { propOr } from 'ramda';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import {
  CrmFreeSpinBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { normalizeFreeSpinBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useBffBonusesData } from '../bffBonuses';

const selectFreeSpinBonuses = () => propOr({}, 'freeSpinBonuses');
const selectFreeSpinBonusesHistory = () => propOr({}, 'freeSpinBonusesHistory');
const selectBonusDetails = () => propOr({}, 'bonusDetails');

export const useFreeSpinBonus = (bonusId?: number) => {
  const getCurrencySymbol = useGetCurrencySymbol();
  const freeSpinBonuses = useBonusesStore<
    StoredBonusesStructureType<CrmFreeSpinBonusType>
  >(selectFreeSpinBonuses());
  const freeSpinBonusesHistory = useBonusesStore<
    StoredBonusesStructureType<CrmFreeSpinBonusType>
  >(selectFreeSpinBonusesHistory());
  const bonusDetails =
    useBonusesStore<CrmFreeSpinBonusType>(selectBonusDetails());
  const bffBonusesData = useBffBonusesData<CrmFreeSpinBonusType>();
  const { data: bonusesData } = freeSpinBonuses;
  const { data: bonusesHistoryData } = freeSpinBonusesHistory;
  const { t, f } = useI18n();

  const { deposit: userBalance = 0 } = useActiveWalletFields(['deposit']);
  const { wallets = [], feWallets } = useUserStore(['wallets', 'feWallets']);
  const userData = { userBalance, wallets, feWallets };

  const bonusData: CrmFreeSpinBonusType = bonusId
    ? {
        ...bonusesData,
        ...bonusesHistoryData,
        ...bffBonusesData // should be here for finding freespin bonus when all bonuses in single list
      }[bonusId]
    : bonusDetails;

  return normalizeFreeSpinBonusDetails({
    bonusData,
    userData,
    f,
    t,
    getCurrencySymbol
  });
};
