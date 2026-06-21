import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { bonusesActions } from '../../store';

const { FETCH_ACTIVE_WITHDRAW_BONUSES } = bonusesActions;

export const PreWagerBonusesWrapper = () => {
  const { isPreWagerBonusesEnabled = false, bonuses = {} } = useOtherSettings();
  const { allowBonusCheckOnWithdrawalPageOnly = false } = bonuses;

  useEffect(() => {
    if (isPreWagerBonusesEnabled && !allowBonusCheckOnWithdrawalPageOnly) {
      FETCH_ACTIVE_WITHDRAW_BONUSES();
    }
  }, [isPreWagerBonusesEnabled, allowBonusCheckOnWithdrawalPageOnly]);

  return null;
};
