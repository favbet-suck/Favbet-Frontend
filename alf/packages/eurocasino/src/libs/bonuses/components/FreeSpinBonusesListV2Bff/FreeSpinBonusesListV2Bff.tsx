import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACTIVATION_CHECK_DELAY,
  BFF_BONUS_SECTIONS,
  bonusesActions,
  freeSpinStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  useBffBonusesFetchCallbacks,
  useBonusesStore,
  useGetBonusesCounters
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { scrollTo, useTimeout } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import type { FormFactor, FreeSpinBonusType } from '../../types';
import { BonusCardByTypeBff } from '../BonusCardByTypeBff';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES, SET_IS_UPDATE_FREE_SPIN_BONUS_LIST } =
  bonusesActions;

type FreeSpinBonusesListV2BffType = {
  title: string;
  setIsBonusFetched: (value: boolean) => void;
  isBonusFetched: boolean;
  setIsEmptyBonusList: () => void;
};

const FreeSpinBonusesListV2Bff: FC<FreeSpinBonusesListV2BffType> = ({
  title,
  setIsBonusFetched,
  isBonusFetched,
  setIsEmptyBonusList = noop
}) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const [reloadCount, setReloadCount] = useState(1);
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isInitialLoaded,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useBffBonusesFetchCallbacks({
    bonusSection: BFF_BONUS_SECTIONS.FREE_SPINS,
    isFetchWagerBonuses: false // already fetched in FundsBonusesListV2 so no need here
  });
  const { isUpdateFreeSpinBonusList, bffBonuses } = useBonusesStore([
    'isUpdateFreeSpinBonusList',
    'bffBonuses'
  ]);

  const allTypesBonusesData = bffBonuses.data;
  const freeSpinSectionBonuses =
    bffBonuses.sections[BFF_BONUS_SECTIONS.FREE_SPINS];
  const { ids: bonusesIds, isNextPageExist } = freeSpinSectionBonuses;

  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const fetchCounters = useGetBonusesCounters([
    OTHER_BONUS_TYPES.ALL_TYPES_BONUSES
  ]);

  const onAfterAccept = useCallback(
    async (bonus: FreeSpinBonusType, platform: FormFactor) => {
      fetchCounters();
      loadBonusesList();
      scrollTo({ behavior: 'smooth' });

      const searchBonus = allTypesBonusesData[bonus?.freespinId];

      if (
        searchBonus &&
        searchBonus.typeCheckingBonusType === 'crm_free_spins' &&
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
    [loadBonusesList, allTypesBonusesData, fetchCounters]
  );

  const onAfterWagerAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, isPreWagerBonusesEnabled, loadBonusesList]);

  const isActivation = useMemo(
    () =>
      bonusesIds.some(
        (bonusId) =>
          allTypesBonusesData[bonusId].state ===
          freeSpinStates.FREESPIN_ACCEPT_REQUEST
      ),
    [allTypesBonusesData, bonusesIds]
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
              <BonusCardByTypeBff
                bonusId={id}
                key={id}
                onAccept={onAfterAccept}
                onWagerAccept={onAfterWagerAccept}
              />
            ))}
          </BonusListGridWrapper>
        </>
      )}
      {isNextPageExist && isDesktop && (
        <BonusListShowMoreButton
          onClick={loadMoreBonusesList}
          title={t('account.bonusCard.freespins.showMore')}
          isFetching={isFetchingMoreBonuses}
        />
      )}
    </Box>
  );
};

export default FreeSpinBonusesListV2Bff;
