import { useEffect } from 'react';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { bonusesActions } from '../../store';

const { FETCH_ACTIVE_WITHDRAW_BONUSES, FETCH_ACTIVE_DEPOSIT_BONUSES } =
  bonusesActions;

export const BonusesWrapper = () => {
  const { userInfoLoaded = false, isLoggedIn } = useUserInfoLoaded();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.RISK_FREE,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  useEffect(() => {
    if (isLoggedIn && isPreWagerBonusesEnabled) {
      FETCH_ACTIVE_WITHDRAW_BONUSES();
      FETCH_ACTIVE_DEPOSIT_BONUSES();
    }
  }, [isPreWagerBonusesEnabled, isLoggedIn]);

  useEffect(() => {
    fetchCounters();
  }, [userInfoLoaded]);

  return null;
};
