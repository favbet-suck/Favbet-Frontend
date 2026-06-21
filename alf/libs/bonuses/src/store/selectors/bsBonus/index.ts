import { propOr } from 'ramda';
import { useOtherSettings } from '@namespace/cms';
import { FFunction, TFunction, useI18n } from '@namespace/i18n';
import {
  useActiveWalletFields,
  useGetCurrentCurrency,
  useUserStore
} from '@namespace/user/src/store';
import {
  BONUS_HISTORY_STATUSES,
  BONUS_TYPE,
  bonusSystemStates,
  PWS_BONUS_TYPE
} from '../../../constants';
import {
  BonusConvertationConfigType,
  BonusSystemStateKeys,
  CrmFundsBonusType,
  NormalizedBsBonusType,
  StoredBonusesStructureType
} from '../../../types';
import { convertBonusFields } from '../../../utils/convertBonusFields';
import { type ExtendedBonusDetail } from '../../../utils/prepareBonusDetailsList';
import { normalizeBsBonusDetails } from '../../normalizers/normalizeBsBonusDetails';
import { useBonusesStore } from '../../store';
import { useBffBonusesData } from '../bffBonuses';

const selectBonusDetails = () => propOr({}, 'bonusDetails');
const selectBsBonuses = () => propOr({}, 'bsBonuses');
const selectBsBonusesHistory = () => propOr({}, 'bsBonusesHistory');

type useFundsBonusOptionsProps = {
  isShowFreeSpinsCountForPws?: boolean;
  isWagerAmountBeforeGameNameForPws?: boolean;
  isShowZeroTotalWagerForCompletedPws?: boolean;
  pwsAdditionalWagerStates?: BonusSystemStateKeys[];
  createBonusDetailsFormatter?: (
    t: TFunction,
    f: FFunction,
    options?: Record<string, unknown>
  ) => (
    bonusData: NormalizedBsBonusType | CrmFundsBonusType
  ) => ExtendedBonusDetail[];
  convertationConfig?: BonusConvertationConfigType;
};

export const useBsBonus = (
  bonusId?: number,
  {
    isShowFreeSpinsCountForPws = false,
    isWagerAmountBeforeGameNameForPws = false,
    isShowZeroTotalWagerForCompletedPws = false,
    pwsAdditionalWagerStates,
    // Custom bonus details list normalizer
    createBonusDetailsFormatter,
    convertationConfig
  }: useFundsBonusOptionsProps = {}
) => {
  const { bonuses = {} } = useOtherSettings();
  const { isShowServices = true, isShowMaxBonus = false } = bonuses;
  const bsBonuses =
    useBonusesStore<StoredBonusesStructureType<NormalizedBsBonusType>>(
      selectBsBonuses()
    );
  const bsBonusesHistory = useBonusesStore<
    StoredBonusesStructureType<NormalizedBsBonusType>
  >(selectBsBonusesHistory());
  const { data: bsBonusesData } = bsBonuses;
  const { data: bsBonusesHistoryData } = bsBonusesHistory;
  const bonusDetails =
    useBonusesStore<NormalizedBsBonusType>(selectBonusDetails());
  const bffBonusesData = useBffBonusesData<NormalizedBsBonusType>();
  const { t, f } = useI18n();
  const { deposit: userBalance = 0 } = useActiveWalletFields(['deposit']);
  const { wallets = [], feWallets } = useUserStore(['wallets', 'feWallets']);
  const userData = { userBalance, wallets, feWallets };

  const userCurrency = useGetCurrentCurrency();
  const bonusData: NormalizedBsBonusType = bonusId
    ? ([
        ...Object.values(bsBonusesData),
        ...Object.values(bsBonusesHistoryData),
        ...Object.values(bffBonusesData) // should be here for finding funds bonus when all bonuses in single list
      ].find(({ bonusId: bId }) => bId === bonusId) as NormalizedBsBonusType)
    : bonusDetails;
  const { fullBonusType, bonusType, status } = bonusData;

  const { fieldsToConvert, rates } = convertationConfig || {};

  const isBonusHistory = BONUS_HISTORY_STATUSES.includes(status);

  const convertedBonus = !isBonusHistory
    ? (convertBonusFields({
        bonus: bonusData,
        currency: userCurrency,
        rates,
        fieldsToConvert
      }) as NormalizedBsBonusType)
    : bonusData;

  const isActuallyPwsBonus =
    fullBonusType === BONUS_TYPE.BS_PWS || bonusType === PWS_BONUS_TYPE;

  const getCustomBonusDetails = createBonusDetailsFormatter?.(t, f, {
    isShowMaxBonus,
    isShowServices
  });

  return normalizeBsBonusDetails({
    bonusData: convertedBonus,
    userData,
    t,
    f,
    isShowServices,
    isShowMaxBonus,
    ...(isActuallyPwsBonus && {
      isShowFreeSpinsCount: isShowFreeSpinsCountForPws,
      isWagerAmountBeforeGameName: isWagerAmountBeforeGameNameForPws,
      isShowWagerWithZeroTotal:
        isShowZeroTotalWagerForCompletedPws &&
        bonusData?.state === bonusSystemStates.COMPLETED,
      pwsAdditionalWagerStates
    }),
    ...(getCustomBonusDetails && {
      getCustomBonusDetailsList: getCustomBonusDetails
    })
  });
};
