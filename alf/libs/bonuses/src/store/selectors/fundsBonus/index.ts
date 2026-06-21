import { propOr } from 'ramda';
import { useOtherSettings } from '@namespace/cms';
import { FFunction, TFunction, useI18n } from '@namespace/i18n';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import {
  CrmFundsBonusType,
  NormalizedBsBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { type ExtendedBonusDetail } from '../../../utils/prepareBonusDetailsList';
import { normalizeFundsBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useBffBonusesData } from '../bffBonuses';

const selectBonusDetails = () => propOr({}, 'bonusDetails');
const selectCrmFundsBonuses = () => propOr({}, 'crmFundsBonuses');
const selectCrmFundsBonusesHistory = () => propOr({}, 'crmFundsBonusesHistory');

type useFundsBonusOptionsProps = {
  createBonusDetailsFormatter?: (
    t: TFunction,
    f: FFunction,
    options?: Record<string, unknown>
  ) => (
    bonusData: NormalizedBsBonusType | CrmFundsBonusType
  ) => ExtendedBonusDetail[];
};

export const useFundsBonus = (
  bonusId?: number,
  {
    // Custom bonus details list normalizer
    createBonusDetailsFormatter
  }: useFundsBonusOptionsProps = {}
) => {
  const { bonuses = {} } = useOtherSettings();
  const { isShowServices = true, isShowMaxBonus = false } = bonuses;
  const crmFundsBonuses = useBonusesStore<
    StoredBonusesStructureType<CrmFundsBonusType>
  >(selectCrmFundsBonuses());
  const crmFundsBonusesHistory = useBonusesStore<
    StoredBonusesStructureType<CrmFundsBonusType>
  >(selectCrmFundsBonusesHistory());
  const { data: crmBonusesData } = crmFundsBonuses;
  const { data: crmBonusesHistoryData } = crmFundsBonusesHistory;
  const bonusDetails = useBonusesStore<CrmFundsBonusType>(selectBonusDetails());
  const bffBonusesData = useBffBonusesData<CrmFundsBonusType>();
  const { t, f } = useI18n();

  const { deposit: userBalance = 0 } = useActiveWalletFields(['deposit']);
  const { wallets = [], feWallets } = useUserStore(['wallets', 'feWallets']);
  const userData = { userBalance, wallets, feWallets };

  const bonusData: CrmFundsBonusType = bonusId
    ? ([
        ...Object.values(crmBonusesData),
        ...Object.values(crmBonusesHistoryData),
        ...Object.values(bffBonusesData) // should be here for finding funds bonus when all bonuses in single list
      ].find(({ bonusId: bId }) => bId === bonusId) as CrmFundsBonusType)
    : bonusDetails;

  const getCustomBonusDetails = createBonusDetailsFormatter?.(t, f, {
    isShowMaxBonus,
    isShowServices
  });

  return normalizeFundsBonusDetails({
    bonusData,
    userData,
    t,
    f,
    isShowServices,
    ...(getCustomBonusDetails && {
      getCustomBonusDetailsList: getCustomBonusDetails
    })
  });
};
