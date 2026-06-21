import { useCallback, useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useMatchPaths } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import { selectBonusSystemBonus, unselectBonusSystemBonus } from '../../api';
import { BONUS_SLIDER_BONUS_TYPES } from '../../constants';
import { useDepositBonuses } from '../../hooks/useDepositBonuses';
import { SliderContainer } from './SliderContainer';

export const BonusSlider = ({
  hasBonus,
  depositAmount,
  isCrypto
}: {
  hasBonus: boolean;
  depositAmount?: number;
  isCrypto?: boolean;
}) => {
  const {
    isPreWagerBonusesEnabled = false,
    isPreWagerDepositFundsEnabled = true,
    isNewBonusImagesEnabled = false,
    quickDepositNotificationOnGamePageConfig = {},
    isRefetchDepositBonusesEnabled = false
  } = useOtherSettings();
  const {
    bonuses,
    bonusesByType,
    fetchBonuses,
    isHasBonusSystemBonuses,
    activeBonusSystemBonusId
  } = useDepositBonuses({
    isPreWagerBonusesEnabled,
    isPreWagerDepositFundsEnabled,
    isNewBonusImagesEnabled,
    isRefetchDepositBonusesEnabled
  });
  const { defaultCurrency = '' } = useUserStore(['defaultCurrency']);
  const { currency = '' } = useActiveWalletFields(['currency']);
  const userCurrency = (currency || defaultCurrency).toUpperCase();
  const activeBonusSliderBonusIdLocal: number | null = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS
  );
  const [activeBonusId, setActiveBonusId] = useState(
    activeBonusSliderBonusIdLocal
  );
  const {
    shouldShowBonusSliderOnQuickDeposit = false,
    quickDepositPathsToBonusSliderShow = []
  } = quickDepositNotificationOnGamePageConfig;

  const isQuickDepositPath = useMatchPaths(quickDepositPathsToBonusSliderShow, {
    end: false
  });
  const isActiveBonusAvailable = useMemo(
    () =>
      bonuses?.some((bonus) => {
        if (activeBonusId) {
          return bonus?.bonusId === activeBonusId;
        }

        return false;
      }),
    [bonuses, activeBonusId]
  );

  const { BonusSlider: PartnerBonusSlider } = useThemeComponents();

  const shouldShowBonusSlider = isQuickDepositPath
    ? shouldShowBonusSliderOnQuickDeposit
    : true;

  const handleBonusClick = useCallback(
    async ({ bonusId, type }: { bonusId: number; type: string }) => {
      if (
        type === BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM &&
        activeBonusSystemBonusId !== bonusId
      ) {
        await selectBonusSystemBonus({ bonusId });
        await fetchBonuses({ disableCRMBonusesLoad: true });
      }
      if (
        activeBonusSystemBonusId &&
        (type !== BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM ||
          activeBonusSystemBonusId === bonusId)
      ) {
        await unselectBonusSystemBonus({ bonusId: activeBonusSystemBonusId });
        await fetchBonuses({ disableCRMBonusesLoad: true });
      }

      if (
        Number(activeBonusId) === bonusId ||
        bonusId === activeBonusSystemBonusId
      ) {
        setActiveBonusId(null);
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
          null
        );
      } else {
        setActiveBonusId(bonusId);
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
          bonusId || null
        );
      }
    },
    [activeBonusId, activeBonusSystemBonusId, fetchBonuses]
  );

  if (!hasBonus || !isHasBonusSystemBonuses || !shouldShowBonusSlider) {
    return null;
  }

  if (PartnerBonusSlider) {
    return (
      <PartnerBonusSlider
        bonuses={bonuses}
        bonusesByType={bonusesByType}
        handleBonusClick={handleBonusClick}
        activeBonusSystemBonusId={activeBonusSystemBonusId}
        userCurrency={userCurrency}
        depositAmount={depositAmount}
        isCrypto={isCrypto}
      />
    );
  }

  if (!bonuses.length) {
    return null;
  }

  return (
    <Box
      direction="column"
      padding="m 0 0 0"
      data-role="bonus-slider-container"
    >
      <SliderContainer
        bonuses={bonuses}
        handleBonusClick={handleBonusClick}
        activeBonusId={
          activeBonusSystemBonusId ||
          (isActiveBonusAvailable && activeBonusId) ||
          null
        }
        userCurrency={userCurrency}
      />
    </Box>
  );
};
