import { useCallback, useMemo } from 'react';
import {
  BONUS_DETAILS_KEYS,
  BONUS_SLIDER_BONUS_TYPES,
  convertBonusFields,
  normalizeBsBonusesList,
  useConvertationConfig
} from '@namespace/bonuses';
import {
  normalizeFreeSpinBonusDetails,
  normalizeFundsBonusDetails
} from '@namespace/bonuses/src/store/normalizers';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import { useConvertToWalletCryptoByRate } from '../../../../hooks/useConvertToWalletCryptoByRate';
import { createBonusDetailsFormatter } from '../../../bonuses/utils/createBonusDetailsFormatter';

const sortBonusDetails = (details) => {
  const bonusDetailsOrder = [
    BONUS_DETAILS_KEYS.MIN_DEPOSIT,
    BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
    BONUS_DETAILS_KEYS.BONUS_AMOUNT,
    BONUS_DETAILS_KEYS.FREE_SPINS,
    BONUS_DETAILS_KEYS.MAX_BONUS
  ];

  return details.sort((a, b) => {
    const ai = bonusDetailsOrder.includes(a.key)
      ? bonusDetailsOrder.indexOf(a.key)
      : Infinity;
    const bi = bonusDetailsOrder.includes(b.key)
      ? bonusDetailsOrder.indexOf(b.key)
      : Infinity;
    return ai - bi;
  });
};

export const useNormalizedBonuses = ({ bonusesByType = {}, userCurrency }) => {
  const { bonuses = {} } = useOtherSettings();
  const { isShowServices = true, isShowMaxBonus = false } = bonuses;
  const { t, f } = useI18n();
  const { deposit: userBalance = 0 } = useActiveWalletFields(['deposit']);
  const { wallets = [], feWallets } = useUserStore(['wallets', 'feWallets']);
  const userData = { userBalance, wallets, feWallets };
  const getCurrencySymbol = useGetCurrencySymbol();

  const { getConvertedValue } = useConvertToWalletCryptoByRate(userCurrency);
  const convertationConfig = useConvertationConfig();
  const { fieldsToConvert, rates } = convertationConfig || {};

  const getCustomBonusDetails = createBonusDetailsFormatter(t, f, {
    isShowMaxBonus,
    isShowServices
  });

  const fsCustomBonusDetails = useCallback(
    (fsNormalizedBonus) => [
      {
        key: BONUS_DETAILS_KEYS.MIN_DEPOSIT,
        name: t('web.personaloffice.bonuses.min.deposit'),
        value: `${getConvertedValue(fsNormalizedBonus.incomeDepositMin)} ${userCurrency}`,
        isDisplay: Boolean(fsNormalizedBonus.incomeDepositMin)
      },
      {
        key: BONUS_DETAILS_KEYS.FREE_SPINS,
        name: t('web.personaloffice.bonuses.free.spins'),
        value: `${String(fsNormalizedBonus.freespinCount)} ${t('web.personaloffice.bonuses.freespins.count')}`,
        isDisplay: true
      },
      {
        key: BONUS_DETAILS_KEYS.GAME,
        name: t('web.personaloffice.bonuses.game'),
        value: fsNormalizedBonus.gameName || '',
        isDisplay: true
      },
      {
        key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
        name: t('web.personalOffice.bonuses.wagerAmount'),
        value: t('web.personalOffice.bonuses.wagerNo'),
        isDisplay: true
      }
    ],
    [getConvertedValue, t, userCurrency]
  );

  const normalizedBonuses = useMemo(
    () => [
      ...normalizeBsBonusesList(
        (bonusesByType?.selectableBonuses || []).filter(
          (i) => i.type !== BONUS_SLIDER_BONUS_TYPES.DEFAULT
        ),
        userCurrency,
        false
      ).map((bonus) => {
        const normalized = normalizeFundsBonusDetails({
          bonusData: convertBonusFields({
            bonus,
            currency: userCurrency,
            fieldsToConvert,
            rates
          }),
          userData,
          t,
          f,
          isShowServices
        });

        return {
          ...normalized,
          // use our own bonus details here
          bonusDetailsList: sortBonusDetails(getCustomBonusDetails(normalized))
        };
      })
    ],
    [
      bonusesByType?.selectableBonuses,
      userCurrency,
      userData,
      t,
      f,
      isShowServices,
      getCustomBonusDetails,
      fieldsToConvert,
      rates
    ]
  );
  const normalizedCashbackBonuses = useMemo(
    () =>
      (bonusesByType?.autoSelectableBonuses?.cashbackBonuses || []).map(
        (bonus) => {
          const normalized = normalizeFundsBonusDetails({
            bonusData: bonus,
            userData,
            t,
            f,
            isShowServices,
            isShowMaxBonus
          });

          return {
            ...normalized,
            // use our own bonus details here
            bonusDetailsList: sortBonusDetails(
              getCustomBonusDetails(normalized)
            )
          };
        }
      ),
    [
      bonusesByType?.autoSelectableBonuses?.cashbackBonuses,
      userData,
      t,
      f,
      isShowServices,
      isShowMaxBonus,
      getCustomBonusDetails
    ]
  );
  const normalizedFreeSpinBonuses = useMemo(
    () =>
      (bonusesByType?.autoSelectableBonuses?.freeSpinsBonuses || [])
        .filter((bonus) => bonus.incomeDepositMin > 0)
        .map((bonusData) => {
          const normalized = normalizeFreeSpinBonusDetails({
            bonusData,
            userData,
            t,
            f,
            getCurrencySymbol
          });

          return {
            ...normalized,
            // use our own bonus details here
            bonusDetailsList: fsCustomBonusDetails(normalized)
          };
        }),
    [
      bonusesByType?.autoSelectableBonuses?.freeSpinsBonuses,
      userData,
      t,
      f,
      getCurrencySymbol,
      fsCustomBonusDetails
    ]
  );

  return {
    normalizedBsBonuses: normalizedBonuses,
    normalizedCashbackBonuses,
    normalizedFreeSpinBonuses
  };
};
