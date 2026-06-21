import { useEffect, useMemo, useState } from 'react';
import { useDepositBonuses } from '@namespace/bonuses';
import { selectBonusSystemBonus } from '@namespace/bonuses/src/api/selectBonusSystemBonus';
import { unselectBonusSystemBonus } from '@namespace/bonuses/src/api/unselectBonusSystemBonus';
import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses/src/constants';
import { useOtherSettings } from '@namespace/cms';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useBettingCurrency } from '@namespace/user/src/store';
import { getBonusType } from '../../../bonuses/utils/getBonusType';
import { useNormalizedBonuses } from '../useNormalizedBonuses';

export const useDepositBonusSelection = (selectedDepositCurrency) => {
  const bettingCurrency = useBettingCurrency();

  const [selectionLoading, setSelectionLoading] = useState(false);

  const {
    isPreWagerBonusesEnabled = false,
    isPreWagerDepositFundsEnabled = true,
    requestFreeSpinBonusesSeparatedly = false,
    isRefetchDepositBonusesEnabled = false,
    wheelOfFortune = {}
  } = useOtherSettings();
  const { enabled: isWheelEnabled } = wheelOfFortune;

  const specificFundsBonusFilters = useMemo(
    () => ({
      bonusCurrency: selectedDepositCurrency
    }),
    [selectedDepositCurrency]
  );

  const depositBonuses = useDepositBonuses({
    isPreWagerBonusesEnabled,
    isPreWagerDepositFundsEnabled,
    bettingCurrency,
    additionalFundsBonusFilters: specificFundsBonusFilters,
    requestFreeSpinBonusesSeparatedly,
    isRefetchDepositBonusesEnabled,
    isWheelEnabled
  });

  const {
    bonuses,
    bonusesByType,
    activeBonusSystemBonusId,
    isHasBonusSystemBonuses,
    isHasFreeSpinsBonuses,
    fetchBonuses,
    fetchFundsBonuses
  } = depositBonuses;

  const filteredCashbackBonuses = bonuses.filter(
    (bonus) =>
      bonus.type === BONUS_SLIDER_BONUS_TYPES.CASHBACK &&
      'incomeDepositMin' in bonus
  );

  const modifiedBonusesByType = {
    ...bonusesByType,
    autoSelectableBonuses: {
      cashbackBonuses: filteredCashbackBonuses,
      ...bonusesByType?.autoSelectableBonuses
    }
  };

  const {
    normalizedBsBonuses,
    normalizedCashbackBonuses,
    normalizedFreeSpinBonuses
  } = useNormalizedBonuses({
    bonusesByType: modifiedBonusesByType,
    userCurrency: selectedDepositCurrency
  });

  const selectedBonusSystemBonus = useMemo(() => {
    if (!activeBonusSystemBonusId) {
      return null;
    }

    const selectedBonus = normalizedBsBonuses.find(
      (bonus) => bonus.bonusId === activeBonusSystemBonusId
    );

    return selectedBonus
      ? {
          bonusId: selectedBonus.bonusId,
          type: selectedBonus.type,
          data: {
            percentOfDeposit: selectedBonus.triggerSettings?.percentOfDeposit,
            maxDeposit: selectedBonus.triggerSettings?.currency?.maxDeposit,
            minDeposit: selectedBonus.triggerSettings?.currency?.minDeposit,
            maxBonusAmount: selectedBonus.maxBonusAmount,
            freespinCount:
              selectedBonus.freeSpinCount ||
              selectedBonus.splitBonusFreeSpinsCount,
            bonusType: getBonusType(selectedBonus)
          }
        }
      : null;
  }, [activeBonusSystemBonusId, normalizedBsBonuses]);

  const selectedAutoBonus = useMemo(() => {
    const freeSpinsBonuses = normalizedFreeSpinBonuses || [];
    const bonus = freeSpinsBonuses[0];

    return bonus
      ? {
          bonusId: bonus.bonusId,
          type: bonus.type,
          data: {
            freespinCount: bonus.freespinCount || 0,
            bonusType: getBonusType(bonus)
          }
        }
      : null;
  }, [normalizedFreeSpinBonuses]);

  // Handler for selecting a bonus system bonus
  const handleSelectBonusSystemBonus = async (selection) => {
    const { bonusId, type } = selection;

    // Handle bonus system selection/unselection
    if (type === BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM) {
      setSelectionLoading(true);
      // TODO: handle request errors and sync local state of selector (bonus switched to target one even if select request failes)
      await selectBonusSystemBonus({ bonusId });
    }

    // Unselect previous bonus if selecting a different type
    if (
      activeBonusSystemBonusId &&
      type !== BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM
    ) {
      setSelectionLoading(true);
      await unselectBonusSystemBonus({
        bonusId: activeBonusSystemBonusId
      });
    }

    // Persist to localStorage
    setLocalStorageValue(
      LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
      bonusId || null
    );

    // Refetch bonuses to sync state
    await fetchBonuses({ disableCRMBonusesLoad: true });

    setSelectionLoading(false);

    return selection;
  };

  useEffect(() => {
    if (selectedDepositCurrency && isPreWagerDepositFundsEnabled) {
      fetchFundsBonuses({ bonusCurrency: selectedDepositCurrency });
    }
  }, [
    selectedDepositCurrency,
    isPreWagerDepositFundsEnabled,
    fetchFundsBonuses
  ]);

  return {
    ...depositBonuses,
    normalizedBsBonuses,
    normalizedCashbackBonuses,
    normalizedFreeSpinBonuses,
    activeBonus: selectedBonusSystemBonus,
    autoSelectedBonus: selectedAutoBonus,
    selectedAutoBonus,
    hasPotentialBonuses: isHasBonusSystemBonuses || isHasFreeSpinsBonuses,
    handleSelectBonusSystemBonus,
    selectionLoading
  };
};
