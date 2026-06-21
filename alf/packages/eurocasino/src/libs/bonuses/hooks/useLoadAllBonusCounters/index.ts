import { useEffect } from 'react';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES,
  useGetBonusesCounters
} from '@namespace/bonuses';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';

export const useLoadAllBonusCounters = (isUseBffForBonuses: boolean) => {
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const countersTypes = isUseBffForBonuses
    ? [OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]
    : [
        ACCOUNTING_BONUS_TYPES.ALL,
        ACCOUNTING_BONUS_TYPES.RISK_FREE,
        ACCOUNTING_BONUS_TYPES.REAL_MONEY,
        ACCOUNTING_BONUS_TYPES.FREE_SPIN,
        ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
        ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
      ];

  const fetchCounters = useGetBonusesCounters(countersTypes);

  useEffect(() => {
    fetchCounters();
  }, []);
};
