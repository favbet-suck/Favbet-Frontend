import { useEffect } from 'react';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { BsBonusCard } from '../../common/BsBonusCard';
import { EmptyBonusHistoryList } from '../../common/EmptyBonusHistoryList';
import { FundsBonusCard } from '../../common/FundsBonusCard';
import { useFundsBonusesHistoryFetchCallbacks } from '../../hooks/useFundsBonusesHistoryFetchCallbacks';
import { useBonusesStore, useFundsBonusesHistory } from '../../store';

import styles from './index.module.css';

const FundsBonusesHistoryList = () => {
  const { t, f } = useI18n();
  const crmFundsBonusesHistory = useBonusesStore('crmFundsBonusesHistory');
  const { ids: crmBonusesIds, totalCount } = crmFundsBonusesHistory;
  const bonusesHistoryList = useFundsBonusesHistory();
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingBonuses,
    isFetchingMoreBonuses
  } = useFundsBonusesHistoryFetchCallbacks();

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'funds',
        registration_date: formattedRegistrationDate,
        history: true
      }
    });
    loadBonusesHistoryList();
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
      {!bonusesHistoryList.length && (
        <EmptyBonusHistoryList
          title={t('account.bonusCard.fundsBonuses.emptyHistoryList')}
        />
      )}
      {bonusesHistoryList.length > 0 && (
        <Box
          component={PersonalOfficeWrapper}
          direction="column"
          data-role="funds-bonuses-history-list-container"
        >
          {bonusesHistoryList.map(({ bonusId, isBsBonus }) =>
            isBsBonus ? (
              <BsBonusCard key={bonusId} bonusId={bonusId} />
            ) : (
              <FundsBonusCard key={bonusId} bonusId={bonusId} />
            )
          )}
          {totalCount > crmBonusesIds.length && (
            <Button
              size="m"
              actionType="color3"
              intent="quaternary"
              onClick={loadMoreBonusesHistoryList}
              className={styles.showMoreButton}
              processing={isFetchingMoreBonuses}
              data-role="funds-bonus-history-show-more"
            >
              {t('account.bonusCard.fundsBonuses.showMore')}
            </Button>
          )}
        </Box>
      )}
    </>
  );
};

const WrappedFundsBonusesHistoryList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <FundsBonusesHistoryList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedFundsBonusesHistoryList;
