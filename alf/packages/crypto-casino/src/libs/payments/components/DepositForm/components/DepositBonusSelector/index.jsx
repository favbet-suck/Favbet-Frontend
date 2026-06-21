import { useCallback, useEffect, useMemo } from 'react';
import {
  BONUS_SLIDER_BONUS_TYPES,
  selectBonusSystemBonus,
  unselectBonusSystemBonus,
  useDepositBonuses
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useBettingCurrency } from '@namespace/user/src/store';
import { BonusSelector } from '../../../../../../components/BonusSelector';

export const DepositBonusSelector = ({ selectedDepositCurrency, onChange }) => {
  const {
    isPreWagerBonusesEnabled = false,
    isPreWagerDepositFundsEnabled = true,
    requestFreeSpinBonusesSeparatedly = false,
    isRefetchDepositBonusesEnabled = false
  } = useOtherSettings();
  const bettingCurrency = useBettingCurrency();

  const specificFundsBonusFilters = useMemo(
    () => ({
      bonusCurrency: selectedDepositCurrency
    }),
    [selectedDepositCurrency]
  );

  const {
    bonuses,
    bonusesByType,
    fetchBonuses,
    isHasBonusSystemBonuses,
    isHasFreeSpinsBonuses,
    activeBonusSystemBonusId,
    fetchFundsBonuses
  } = useDepositBonuses({
    isPreWagerBonusesEnabled,
    isPreWagerDepositFundsEnabled,
    bettingCurrency,
    specificFundsBonusFilters,
    requestFreeSpinBonusesSeparatedly,
    isRefetchDepositBonusesEnabled
  });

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

  useEffect(() => {
    if (selectedDepositCurrency) {
      fetchFundsBonuses({ bonusCurrency: selectedDepositCurrency });
    }
  }, [selectedDepositCurrency]);

  const handleBonusClick = useCallback(
    async ({ bonusId, type }) => {
      if (type === BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM) {
        await selectBonusSystemBonus({ bonusId });
      }
      if (
        activeBonusSystemBonusId &&
        type !== BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM
      ) {
        await unselectBonusSystemBonus({ bonusId: activeBonusSystemBonusId });
      }

      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
        bonusId || null
      );

      onChange(bonusId);

      await fetchBonuses({ disableCRMBonusesLoad: true });
    },
    [activeBonusSystemBonusId, fetchBonuses]
  );

  if (!isHasBonusSystemBonuses && !isHasFreeSpinsBonuses) {
    return null;
  }

  return (
    <BonusSelector
      bonuses={bonuses}
      bonusesByType={modifiedBonusesByType}
      handleBonusClick={handleBonusClick}
      activeBonusSystemBonusId={activeBonusSystemBonusId}
      selectedDepositCurrency={selectedDepositCurrency}
    />
  );
};
