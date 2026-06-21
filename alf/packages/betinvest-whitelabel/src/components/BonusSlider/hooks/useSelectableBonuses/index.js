import { useMemo } from 'react';
import { remove } from 'lodash-es';
import {
  BONUS_SLIDER_BONUS_TYPES,
  normalizeBsBonusesList
} from '@namespace/bonuses';
import { normalizeFundsBonusDetails } from '@namespace/bonuses/src/store/normalizers';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';

export const useSelectableBonuses = ({ bonusesByType = {}, userCurrency }) => {
  const { bonuses = {} } = useOtherSettings();
  const { isShowServices = true, isShowMaxBonus = false } = bonuses;
  const { t, f } = useI18n();
  const { deposit: userBalance = 0 } = useActiveWalletFields(['deposit']);
  const { wallets = [], feWallets } = useUserStore(['wallets', 'feWallets']);
  const userData = { userBalance, wallets, feWallets };

  const selectableBonuses = [...(bonusesByType?.selectableBonuses || [])];

  const noBonusItem = remove(
    selectableBonuses,
    (i) => i.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT
  );

  return useMemo(
    () => [
      ...noBonusItem,
      ...normalizeBsBonusesList(
        selectableBonuses.filter(
          (i) => i.type !== BONUS_SLIDER_BONUS_TYPES.DEFAULT
        ),
        userCurrency,
        false
      ).map((bonus) =>
        normalizeFundsBonusDetails({
          bonusData: bonus,
          userData,
          t,
          f,
          isShowServices,
          isShowMaxBonus,
          isShowBonusAmountText: false
        })
      )
    ],
    [
      selectableBonuses,
      userCurrency,
      noBonusItem,
      userData,
      t,
      f,
      isShowServices,
      isShowMaxBonus
    ]
  );
};
