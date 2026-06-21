import { useMemo } from 'react';
import {
  BONUS_SLIDER_BONUS_TYPES,
  BONUS_TYPE,
  normalizeBsBonusesList,
  PWS_BONUS_TYPE
} from '@namespace/bonuses';
import {
  normalizeFreeSpinBonusDetails,
  normalizeFundsBonusDetails
} from '@namespace/bonuses/src/store/normalizers';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';

export const useNormalizedBonuses = ({ bonusesByType = {}, userCurrency }) => {
  const { bonuses = {} } = useOtherSettings();
  const { isShowServices = true, isShowMaxBonus = false } = bonuses;
  const { t, f } = useI18n();
  const { deposit: userBalance = 0 } = useActiveWalletFields(['deposit']);
  const { wallets = [], feWallets } = useUserStore(['wallets', 'feWallets']);
  const getCurrencySymbol = useGetCurrencySymbol();

  const normalizedBonuses = useMemo(() => {
    return normalizeBsBonusesList(
      (bonusesByType?.selectableBonuses || []).filter(
        (i) => i.type !== BONUS_SLIDER_BONUS_TYPES.DEFAULT
      ),
      userCurrency,
      false
    ).map((bonus) => {
      const { fullBonusType, bonusType } = bonus;
      const isActuallyPwsBonus =
        fullBonusType === BONUS_TYPE.BS_PWS || bonusType === PWS_BONUS_TYPE;

      return normalizeFundsBonusDetails({
        bonusData: bonus,
        userData: { userBalance, wallets, feWallets },
        t,
        f,
        isShowServices,
        ...(isActuallyPwsBonus && {
          isShowFreeSpinsCount: true,
          isWagerAmountBeforeGameName: true
        })
      });
    });
  }, [
    bonusesByType?.selectableBonuses,
    userCurrency,
    userBalance,
    wallets,
    feWallets,
    t,
    f,
    isShowServices
  ]);

  const normalizedCashbackBonuses = useMemo(
    () =>
      (bonusesByType?.autoSelectableBonuses?.cashbackBonuses || []).map(
        (bonus) => {
          return normalizeFundsBonusDetails({
            bonusData: bonus,
            userData: { userBalance, wallets, feWallets },
            t,
            f,
            isShowServices,
            isShowMaxBonus
          });
        }
      ),
    [
      bonusesByType?.autoSelectableBonuses?.cashbackBonuses,
      userBalance,
      wallets,
      feWallets,
      t,
      f,
      isShowServices,
      isShowMaxBonus
    ]
  );

  const normalizedFreeSpinBonuses = useMemo(
    () =>
      (bonusesByType?.autoSelectableBonuses?.freeSpinsBonuses || [])
        .filter((bonus) => bonus.incomeDepositMin > 0)
        .map((bonusData) => {
          return normalizeFreeSpinBonusDetails({
            bonusData,
            userData: { userBalance, wallets, feWallets },
            t,
            f,
            getCurrencySymbol
          });
        }),
    [
      bonusesByType?.autoSelectableBonuses?.freeSpinsBonuses,
      userBalance,
      wallets,
      feWallets,
      t,
      f,
      getCurrencySymbol
    ]
  );

  return {
    selectableBonuses: normalizedBonuses,
    autoSelectableBonuses: {
      cashbackBonuses: normalizedCashbackBonuses,
      freeSpinsBonuses: normalizedFreeSpinBonuses
    }
  };
};
