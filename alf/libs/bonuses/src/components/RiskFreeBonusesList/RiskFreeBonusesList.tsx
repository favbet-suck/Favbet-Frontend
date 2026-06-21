import { useCallback, useEffect, useMemo, useState } from 'react';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { scrollTo, useTimeout } from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { EmptyBetInsuranceList } from '../../common/EmptyBetInsuranceList';
import { EmptyBonusList } from '../../common/EmptyBonusList';
import { HistoryButton } from '../../common/HistoryButton';
import { RiskFreeBonusCard } from '../../common/RiskFreeBonusCard';
import {
  ACCOUNTING_BONUS_TYPES,
  ACTIVATION_CHECK_DELAY,
  BONUS_SYSTEM_BONUS_TYPE,
  MAX_ACTIVATION_CHECK_ATTEMPT,
  riskFreeStates
} from '../../constants';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useRiskFreeBonusesFetchCallbacks } from '../../hooks/useRiskFreeBonusesFetchCallbacks';
import { useBonusesStore } from '../../store';

import styles from './index.module.css';

const RiskFreeBonusesList = () => {
  const { t, f } = useI18n();
  const [reloadCount, setReloadCount] = useState(1);
  const { riskFreeBonusHistory } = useGeneralRoutes();
  const { isPreWagerBonusesEnabled = false, isBetInsuranceEnabled = false } =
    useOtherSettings();
  const riskFreeBonuses = useBonusesStore('riskFreeBonuses');
  const { data: bonusesList, ids: bonusesIds, totalCount } = riskFreeBonuses;
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useRiskFreeBonusesFetchCallbacks();

  const fetchCounters = useGetBonusesCounters([
    ACCOUNTING_BONUS_TYPES.ALL,
    ACCOUNTING_BONUS_TYPES.REAL_MONEY,
    ACCOUNTING_BONUS_TYPES.RISK_FREE,
    ...(isPreWagerBonusesEnabled ? [BONUS_SYSTEM_BONUS_TYPE] : [])
  ]);

  const onAfterAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, loadBonusesList]);

  const isActivation = useMemo(
    () =>
      Object.values(bonusesList).some(
        ({ state }) => state === riskFreeStates.ERF_STATE_ACTIVATION_REQUEST
      ),
    [bonusesList]
  );
  // remove this hardcode after implementing BCRM-1692`
  const onCheckActivation = useCallback(() => {
    setReloadCount((prev) => prev + 1);
    loadBonusesList();
  }, [loadBonusesList]);

  useEffect(() => {
    logAction(LOG_ACTIONS.PROFILE_BONUS, {
      Category: 'Risk free bet'
    });
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'riskfree',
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
    <Box component={PersonalOfficeWrapper} direction="column">
      {!bonusesIds.length &&
        (isBetInsuranceEnabled ? (
          <EmptyBetInsuranceList />
        ) : (
          <EmptyBonusList title={t('account.bonusCard.riskFree.emptyList')} />
        ))}
      {bonusesIds.length > 0 && (
        <>
          {bonusesIds.map((id) => (
            <RiskFreeBonusCard bonusId={id} key={id} onAccept={onAfterAccept} />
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
              {t('account.riskFree.showMore')}
            </Button>
          )}
        </>
      )}
      <HistoryButton
        link={riskFreeBonusHistory}
        title={t('account.riskFree.historyButtonLabel')}
      />
    </Box>
  );
};

const WrappedRiskFreeBonusesList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <RiskFreeBonusesList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedRiskFreeBonusesList;
