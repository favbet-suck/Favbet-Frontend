import { useCallback, useEffect, useMemo, useState } from 'react';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { scrollTo, useTimeout } from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { EmptyBonusList } from '../../common/EmptyBonusList';
import { FreeSpinBonusCard } from '../../common/FreeSpinBonusCard';
import { HistoryButton } from '../../common/HistoryButton';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  freeSpinStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useFreeSpinBonusesFetchCallbacks } from '../../hooks/useFreeSpinBonusesFetchCallbacks';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useBonusesStore } from '../../store';
import { NormalizedCrmFreeSpinBonusType } from '../../types';

import styles from './index.module.css';

const FreeSpinBonusesList = () => {
  const { t, f } = useI18n();
  const { casinoBonusHistory } = useGeneralRoutes();
  const [reloadCount, setReloadCount] = useState(1);
  const freeSpinBonuses = useBonusesStore('freeSpinBonuses');
  const { data: bonusesList, ids: bonusesIds, totalCount } = freeSpinBonuses;
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useFreeSpinBonusesFetchCallbacks();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const onAfterAccept = useCallback(
    async (bonus: NormalizedCrmFreeSpinBonusType, platform: string) => {
      fetchCounters();
      loadBonusesList();
      scrollTo({ behavior: 'smooth' });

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
    },
    [bonusesList, fetchCounters, loadBonusesList]
  );

  const onAfterWagerAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, loadBonusesList]);

  const isActivation = useMemo(
    () =>
      Object.values(bonusesList).some(
        ({ state }) => state === freeSpinStates.FREESPIN_ACCEPT_REQUEST
      ),
    [bonusesList]
  );
  // remove this hardcode after implementing BCRM-1692`
  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusesList();
  }, [loadBonusesList]);

  useTimeout(
    onCheckActivation,
    !isActivation || reloadCount > MAX_ACTIVATION_CHECK_ATTEMPT
      ? null
      : ACTIVATION_CHECK_DELAY * reloadCount
  );

  useEffect(() => {
    logAction(LOG_ACTIONS.PROFILE_BONUS, {
      Category: 'Free Spins'
    });
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'freespins',
        registration_date: formattedRegistrationDate
      }
    });
    loadBonusesList();
  }, []);

  if (isFetchingBonuses) {
    return (
      <SkeletTable
        classNames={{
          classNameItem: styles.skeletHeight,
          classNameWrapper: styles.skeletWrapper
        }}
      />
    );
  }

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {!bonusesIds.length && (
        <EmptyBonusList title={t('account.bonusCard.freespins.emptyList')} />
      )}
      {bonusesIds.length > 0 && (
        <>
          {bonusesIds.map((id) => (
            <FreeSpinBonusCard
              bonusId={id}
              key={id}
              onAccept={onAfterAccept}
              onWagerAccept={onAfterWagerAccept}
            />
          ))}
          {totalCount > bonusesIds.length && (
            <Button
              size="m"
              actionType="color3"
              intent="quaternary"
              onClick={loadMoreBonusesList}
              className={styles.showMoreButton}
              processing={isFetchingMoreBonuses}
            >
              {t('account.bonusCard.freespins.showMore')}
            </Button>
          )}
        </>
      )}
      <HistoryButton
        title={t('account.freespins.historyButtonLabel')}
        link={casinoBonusHistory}
      />
    </Box>
  );
};

const WrappedFreeSpinBonusesList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <FreeSpinBonusesList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedFreeSpinBonusesList;
