import { FC, Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusesActions,
  fundsStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  PWS_BONUS_TYPE,
  useBonusesStore,
  useFundsBonuses,
  useFundsBonusesFetchCallbacks,
  useGetBonusesCounters,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';
import { scrollTo, useTimeout } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import BsBonusCard from '../BsBonusCard';
import FundsBonusCard from '../FundsBonusCard';
import PwsBonusCard from '../PwsBonusCard';

import styles from './index.module.css';

const { SET_IS_UPDATE_FUNDS_BONUS_LIST } = bonusesActions;

type FundsBonusesListType = {
  title: string;
  setIsBonusFetched: (value: boolean) => void;
  isBonusFetched: boolean;
  setIsEmptyBonusList: () => void;
};

const FundsBonusesList: FC<FundsBonusesListType> = ({
  title,
  setIsBonusFetched,
  isBonusFetched,
  setIsEmptyBonusList = noop
}) => {
  const { t } = useI18n();
  const { isUpdateFundsBonusList, crmFundsBonuses } = useBonusesStore([
    'isUpdateFundsBonusList',
    'crmFundsBonuses'
  ]);
  const { ids: crmBonusesIds, totalCount } = crmFundsBonuses;
  const isBsWagerActive = useIsBsWagerBonusActive();
  const [reloadCount, setReloadCount] = useState(1);
  const bonusesList = useFundsBonuses();
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isInitialLoaded
  } = useFundsBonusesFetchCallbacks();
  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : []),
    ...(isJackpotBonusTabEnabled ? [OTHER_BONUS_TYPES.JACKPOT_WINS] : [])
  ]);

  const isActivation = useMemo(
    () =>
      bonusesList.some(
        ({ state }) => state === fundsStates.PROPOSED_ACCEPT_REQUEST_BY_GAMER
      ),
    [bonusesList]
  );

  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusesList();
  }, [loadBonusesList]);

  const onAfterAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, loadBonusesList]);

  useEffect(() => {
    logAction(LOG_ACTIONS.PROFILE_BONUS, {
      Category: 'Funds'
    });
    loadBonusesList();
  }, []);

  useTimeout(
    onCheckActivation,
    !isActivation || reloadCount > MAX_ACTIVATION_CHECK_ATTEMPT
      ? null
      : ACTIVATION_CHECK_DELAY * reloadCount
  );

  useEffect(() => {
    if (bonusesList.length && !isBonusFetched) {
      setIsBonusFetched(true);
    }
  }, [bonusesList.length, isBonusFetched]);

  useEffect(() => {
    if (isInitialLoaded && !bonusesList.length) {
      setIsEmptyBonusList(true);
    }
  }, [bonusesList.length, isInitialLoaded]);

  useEffect(() => {
    if (isUpdateFundsBonusList) {
      fetchCounters();
      loadBonusesList();
      SET_IS_UPDATE_FUNDS_BONUS_LIST(false);
    }
  }, [isUpdateFundsBonusList, SET_IS_UPDATE_FUNDS_BONUS_LIST, fetchCounters]);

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

  if (!bonusesList.length) {
    return null;
  }

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      wrapperClassName={styles.POwrapper}
    >
      <BonusesListHeader title={title} />
      {bonusesList.length > 0 && (
        <>
          <BonusListGridWrapper>
            {bonusesList.map(({ bonusId, bonusType, isBsBonus }) =>
              isBsBonus ? (
                <Fragment key={bonusId}>
                  {bonusType === PWS_BONUS_TYPE ? (
                    <PwsBonusCard
                      bonusId={bonusId}
                      onAccept={onAfterAccept}
                      onWagerAccept={onAfterAccept}
                      isThereActiveBonus={isBsWagerActive}
                    />
                  ) : (
                    <BsBonusCard
                      bonusId={bonusId}
                      onAccept={onAfterAccept}
                      onWagerAccept={onAfterAccept}
                      isThereActiveBonus={isBsWagerActive}
                    />
                  )}
                </Fragment>
              ) : (
                <FundsBonusCard
                  key={bonusId}
                  bonusId={bonusId}
                  onAccept={onAfterAccept}
                  onWagerAccept={onAfterAccept}
                />
              )
            )}
            {totalCount > crmBonusesIds.length && (
              <BonusListShowMoreButton
                onClick={loadMoreBonusesList}
                title={t('account.fundsBonus.showMore')}
                isFetching={isFetchingMoreBonuses}
              />
            )}
          </BonusListGridWrapper>
        </>
      )}
    </Box>
  );
};

export default FundsBonusesList;
