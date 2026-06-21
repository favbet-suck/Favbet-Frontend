import { useEffect, useMemo, useState } from 'react';
import { isUndefined } from 'lodash-es';
import { useABSegments } from '@namespace/ab-test';
import {
  AB_TEST_BONUSES_LOBBY,
  AB_TEST_BONUSES_LOBBY_ID
} from '@namespace/ab-test/src/constants';
import { LOG_ACTIONS } from '@namespace/analytics';
import {
  bonusesActions,
  formatBsActiveDepositBonuses,
  getBsActiveDepositBonuses
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

const { FETCH_BONUS_TEMPLATES_IMAGES } = bonusesActions;

export const useDepositSystemBonusesOnCasinoLobby = (isCasino, isMobile) => {
  const { t } = useI18n();
  const { isNewBonusImagesEnabled = false } = useOtherSettings();

  useEffect(() => {
    if (isNewBonusImagesEnabled) {
      FETCH_BONUS_TEMPLATES_IMAGES();
    }
  }, [isNewBonusImagesEnabled]);
  const { includedVariant: abTestCohort, logAction } = useABSegments(
    AB_TEST_BONUSES_LOBBY_ID,
    LOG_ACTIONS.AB_TEST_CLICK_BONUS_CARD_ON_CASINO_LOBBY
  );

  const isDepositBonusesOnLobby =
    [AB_TEST_BONUSES_LOBBY.COHORT1, AB_TEST_BONUSES_LOBBY.COHORT2].includes(
      abTestCohort
    ) &&
    isMobile &&
    isCasino;

  const [bonusSystemBonuses, setBonusSystemBonuses] = useState([]);

  const fetchBonusSystemBonuses = async () => {
    const { campaigns } = await getBsActiveDepositBonuses();
    const isValid = campaigns.some(
      (bonus) => bonus.status === 'potential' && bonus.triggerType === 'deposit'
    );
    if (!isValid) {
      return [];
    }
    const BSBonuses = formatBsActiveDepositBonuses(campaigns, t);
    if (BSBonuses) {
      setBonusSystemBonuses(BSBonuses);
    }
    return BSBonuses;
  };

  const activeBonusSystemBonusId = useMemo(
    () =>
      bonusSystemBonuses?.find(
        ({ isSelectedDeposit, bonusId }) =>
          isSelectedDeposit && !isUndefined(bonusId)
      )?.bonusId,
    [bonusSystemBonuses]
  );

  useEffect(() => {
    if (isDepositBonusesOnLobby) {
      fetchBonusSystemBonuses();
    }
  }, [isDepositBonusesOnLobby]);

  return useMemo(
    () => ({
      bonusSystemBonuses,
      activeBonusSystemBonusId,
      abTestCohort,
      logAction,
      isDepositBonusesOnLobby
    }),
    [
      bonusSystemBonuses,
      activeBonusSystemBonusId,
      abTestCohort,
      isDepositBonusesOnLobby
    ]
  );
};
