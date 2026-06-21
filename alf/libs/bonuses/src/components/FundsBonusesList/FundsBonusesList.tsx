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
import { BsBonusCard } from '../../common/BsBonusCard';
import { EmptyBonusList } from '../../common/EmptyBonusList';
import { FundsBonusCard } from '../../common/FundsBonusCard';
import { HistoryButton } from '../../common/HistoryButton';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  fundsStates,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useFundsBonusesFetchCallbacks } from '../../hooks/useFundsBonusesFetchCallbacks';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import {
  useBonusesStore,
  useFundsBonuses,
  useIsBsWagerBonusActive
} from '../../store';

import styles from './index.module.css';

export const FundsBonusesList = () => {
  const [reloadCount, setReloadCount] = useState(1);
  const { t, f } = useI18n();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  const logAmplitude = useLogAmplitude();
  const crmFundsBonuses = useBonusesStore('crmFundsBonuses');
  const { ids: crmBonusesIds, totalCount } = crmFundsBonuses;
  const isBsWagerActive = useIsBsWagerBonusActive();
  const bonusesList = useFundsBonuses();
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useFundsBonusesFetchCallbacks();

  const { isJackpotBonusTabEnabled } = useGetInHouseJackpotSettings();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();

  const { fundsBonusHistory } = useGeneralRoutes();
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
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'funds',
        registration_date: formattedRegistrationDate
      }
    });
    loadBonusesList();
  }, []);

  useTimeout(
    onCheckActivation,
    !isActivation || reloadCount > MAX_ACTIVATION_CHECK_ATTEMPT
      ? null
      : ACTIVATION_CHECK_DELAY * reloadCount
  );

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
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      data-role="funds-bonus-container"
    >
      {!bonusesList.length && (
        <EmptyBonusList title={t('account.fundsBonus.emptyList')} />
      )}
      {bonusesList.length > 0 && (
        <>
          {bonusesList.map(({ bonusId, isBsBonus }) =>
            isBsBonus ? (
              <BsBonusCard
                key={bonusId}
                bonusId={bonusId}
                onAccept={onAfterAccept}
                onWagerAccept={onAfterAccept}
                isThereActiveBonus={isBsWagerActive}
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
          {totalCount > crmBonusesIds.length && (
            <Button
              size="m"
              actionType="color3"
              intent="quaternary"
              onClick={loadMoreBonusesList}
              className={styles.showMoreButton}
              processing={isFetchingMoreBonuses}
              data-role="funds-bonus-show-more"
            >
              {t('account.fundsBonus.showMore')}
            </Button>
          )}
        </>
      )}

      <HistoryButton
        title={t('account.fundsBonus.historyButtonLabel')}
        link={fundsBonusHistory}
      />
    </Box>
  );
};

const WrappedFundsBonusesList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <FundsBonusesList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedFundsBonusesList;
