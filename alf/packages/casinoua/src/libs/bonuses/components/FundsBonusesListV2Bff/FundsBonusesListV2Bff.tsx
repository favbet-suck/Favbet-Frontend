import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACTIVATION_CHECK_DELAY,
  BFF_BONUS_SECTIONS,
  bonusesActions,
  fundsStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES,
  useBffBonusesFetchCallbacks,
  useBffFundsBonuses,
  useBonusesStore,
  useGetBonusesCounters,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import { scrollTo, useTimeout } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import BsBonusCard from '../BsBonusCard';
import FundsBonusCard from '../FundsBonusCard';

import styles from './index.module.css';

const { SET_IS_UPDATE_FUNDS_BONUS_LIST, SET_IS_UPDATE_FREE_SPIN_BONUS_LIST } =
  bonusesActions;

type FundsBonusesListV2Type = {
  title: string;
  setIsBonusFetched: (value: boolean) => void;
  isBonusFetched: boolean;
  setIsEmptyBonusList: () => void;
};

const FundsBonusesListV2: FC<FundsBonusesListV2Type> = ({
  title,
  setIsBonusFetched,
  isBonusFetched,
  setIsEmptyBonusList = noop
}) => {
  const { t } = useI18n();
  const { isUpdateFundsBonusList, bffBonuses } = useBonusesStore([
    'isUpdateFundsBonusList',
    'bffBonuses'
  ]);
  const isBsWagerActive = useIsBsWagerBonusActive();
  const [reloadCount, setReloadCount] = useState(1);
  const bonusesList = useBffFundsBonuses();
  const fundsSectionBonuses = bffBonuses.sections[BFF_BONUS_SECTIONS.FUNDS];
  const { isNextPageExist } = fundsSectionBonuses;

  const {
    loadBonusesList,
    loadMoreBonusesList,
    isInitialLoaded,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useBffBonusesFetchCallbacks({
    bonusSection: BFF_BONUS_SECTIONS.FUNDS
  });

  const fetchCounters = useGetBonusesCounters([
    OTHER_BONUS_TYPES.ALL_TYPES_BONUSES
  ]);

  const isActivation = useMemo(
    () =>
      bonusesList.some(
        // @ts-expect-error: TODO: add typing when /libs/bonuses will be covered by TS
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

  const onBonusCancelConfirm = useCallback(() => {
    SET_IS_UPDATE_FREE_SPIN_BONUS_LIST(true); // fs bonuses should be updated after accept pwb with cancel of pws bonus
  }, []);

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
            {bonusesList.map(({ bonusId, isBsBonus }) =>
              isBsBonus ? (
                <BsBonusCard
                  key={bonusId}
                  bonusId={bonusId}
                  onAccept={onAfterAccept}
                  onWagerAccept={onAfterAccept}
                  isThereActiveBonus={isBsWagerActive}
                  onBonusCancelConfirm={onBonusCancelConfirm}
                />
              ) : (
                <FundsBonusCard
                  key={bonusId}
                  bonusId={bonusId}
                  onAccept={onAfterAccept}
                  onWagerAccept={onAfterAccept}
                />
              )
            )}
            {isNextPageExist && (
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

export default FundsBonusesListV2;
