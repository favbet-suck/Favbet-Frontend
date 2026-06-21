import { useEffect } from 'react';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { EmptyBonusHistoryList } from '../../common/EmptyBonusHistoryList';
import { RiskFreeBonusCard } from '../../common/RiskFreeBonusCard';
import { useRiskFreeBonusesHistoryFetchCallbacks } from '../../hooks/useRiskFreeBonusesHistoryFetchCallbacks';
import { useBonusesStore } from '../../store';

import styles from './index.module.css';

const RiskFreeBonusesHistoryList = () => {
  const { t, f } = useI18n();
  const riskFreeBonusesHistory = useBonusesStore('riskFreeBonusesHistory');
  const { ids: bonusesIds, totalCount } = riskFreeBonusesHistory;
  const {
    loadBonusesList,
    loadMoreBonusesList,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useRiskFreeBonusesHistoryFetchCallbacks();
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'riskfree',
        registration_date: formattedRegistrationDate,
        history: true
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
    <>
      {!bonusesIds.length && (
        <EmptyBonusHistoryList
          title={t('account.bonusCard.riskFree.emptyHistoryList')}
        />
      )}
      {bonusesIds.length > 0 && (
        <Box component={PersonalOfficeWrapper} direction="column">
          {bonusesIds.map((id) => (
            <RiskFreeBonusCard key={id} bonusId={id} />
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
        </Box>
      )}
    </>
  );
};

const WrappedRiskFreeBonusesHistoryList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <RiskFreeBonusesHistoryList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedRiskFreeBonusesHistoryList;
