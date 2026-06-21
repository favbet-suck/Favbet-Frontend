import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusesActions,
  freeSpinStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  useBonusesStore,
  useFreeSpinBonusesFetchCallbacks,
  useGetBonusesCounters
} from '@namespace/bonuses';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';
import { scrollTo, useTimeout } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import { FormFactor, FreeSpinBonusType } from '../../types';
import FreeSpinBonusCard from '../FreeSpinBonusCard';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES, SET_IS_UPDATE_FREE_SPIN_BONUS_LIST } =
  bonusesActions;

type FreeSpinBonusesListType = {
  title: string;
  setIsBonusFetched: (value: boolean) => void;
  isBonusFetched: boolean;
  setIsEmptyBonusList: () => void;
};

const FreeSpinBonusesList: FC<FreeSpinBonusesListType> = ({
  title,
  setIsBonusFetched,
  isBonusFetched,
  setIsEmptyBonusList = noop
}) => {
  const { t } = useI18n();
  const [reloadCount, setReloadCount] = useState(1);
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isInitialLoaded
  } = useFreeSpinBonusesFetchCallbacks();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isUpdateFreeSpinBonusList, freeSpinBonuses } = useBonusesStore([
    'isUpdateFreeSpinBonusList',
    'freeSpinBonuses'
  ]);
  const { data: bonusesList, ids: bonusesIds, totalCount } = freeSpinBonuses;
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const onAfterAccept = useCallback(
    async (bonus: FreeSpinBonusType, platform: FormFactor) => {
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
    [loadBonusesList, bonusesList, fetchCounters]
  );

  const onAfterWagerAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, isPreWagerBonusesEnabled, loadBonusesList]);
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
    loadBonusesList();
    logAction(LOG_ACTIONS.PROFILE_BONUS, {
      Category: 'Free Spins'
    });
  }, []);

  useEffect(() => {
    if (bonusesIds.length && !isBonusFetched) {
      setIsBonusFetched(true);
    }
  }, [bonusesIds.length, isBonusFetched]);

  useEffect(() => {
    if (isInitialLoaded && !bonusesIds.length) {
      setIsEmptyBonusList(true);
    }
  }, [bonusesIds.length, isInitialLoaded]);

  useEffect(() => {
    if (isUpdateFreeSpinBonusList) {
      fetchCounters();
      loadBonusesList();
      SET_IS_UPDATE_FREE_SPIN_BONUS_LIST(false);
    }
  }, [
    isUpdateFreeSpinBonusList,
    SET_IS_UPDATE_FREE_SPIN_BONUS_LIST,
    fetchCounters
  ]);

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

  if (!bonusesIds.length) {
    return null;
  }

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      wrapperClassName={styles.POwrapper}
    >
      <BonusesListHeader title={title} />
      {bonusesIds.length > 0 && (
        <>
          <BonusListGridWrapper>
            {bonusesIds.map((id) => (
              <FreeSpinBonusCard
                bonusId={id}
                key={id}
                onAccept={onAfterAccept}
                onWagerAccept={onAfterWagerAccept}
              />
            ))}
            {totalCount > bonusesIds.length && (
              <BonusListShowMoreButton
                onClick={loadMoreBonusesList}
                title={t('account.bonusCard.freespins.showMore')}
                isFetching={isFetchingMoreBonuses}
              />
            )}
          </BonusListGridWrapper>
        </>
      )}
    </Box>
  );
};

export default FreeSpinBonusesList;
