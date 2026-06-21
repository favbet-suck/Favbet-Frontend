import { useCallback, useEffect, useMemo, useState } from 'react';
import { isBoolean } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  useGetBonusesCounters
} from '@namespace/bonuses';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';
import { scrollTo, useTimeout } from '@namespace/helpers';

const bonusesLogNames = {
  [ACCOUNTING_BONUS_TYPES.FREE_SPIN]: 'Risk free bet',
  [ACCOUNTING_BONUS_TYPES.REAL_MONEY]: 'Free Spins',
  [ACCOUNTING_BONUS_TYPES.RISK_FREE]: 'Funds'
};

export const useBonusesList = ({
  bonusesType,
  bonusesList,
  loadBonusesList,
  activationState,
  loadPreCondition
}) => {
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const [reloadCount, setReloadCount] = useState(1);

  const isActivation = useMemo(
    () => bonusesList.some(({ state }) => state === activationState),
    [bonusesList, activationState]
  );

  const isLoadAllowed = isBoolean(loadPreCondition) ? loadPreCondition : true;

  const onAfterAccept = useCallback(
    async (bonus, platform) => {
      fetchCounters();
      loadBonusesList();
      scrollTo({ behavior: 'smooth' });

      if (bonusesType === ACCOUNTING_BONUS_TYPES.FREE_SPIN) {
        const searchBonus = bonusesList[bonus?.freespinId];

        if (
          searchBonus &&
          (searchBonus?.gameId.includes('not-mobile') ||
            searchBonus?.gameId.includes('desktop')) &&
          platform === 'mobile'
        ) {
          logAction(LOG_ACTIONS.FREESPIN_INVALID_GAME_ID, {
            gameId: searchBonus?.gameId,
            platform,
            freespinId: bonus.freespinId
          });
        }

        logAction(LOG_ACTIONS.FREESPIN_AFTER_ACCEPT, {
          gameId: searchBonus?.gameId,
          platform,
          freespinId: bonus.freespinId
        });
      }
    },
    [loadBonusesList, bonusesList, fetchCounters, bonusesType]
  );

  // remove this hardcode after implementing BCRM-1692 - for FreeSpin Bonuses?
  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusesList();
  }, [loadBonusesList]);

  useEffect(() => {
    logAction(LOG_ACTIONS.PROFILE_BONUS, {
      Category: bonusesLogNames[bonusesType]
    });

    if (isLoadAllowed) {
      loadBonusesList();
    }
  }, [isLoadAllowed]);

  useTimeout(
    onCheckActivation,
    !isActivation || reloadCount > MAX_ACTIVATION_CHECK_ATTEMPT
      ? null
      : ACTIVATION_CHECK_DELAY * reloadCount
  );

  return {
    fetchCounters,
    onAfterAccept,
    isPreWagerBonusesEnabled
  };
};
