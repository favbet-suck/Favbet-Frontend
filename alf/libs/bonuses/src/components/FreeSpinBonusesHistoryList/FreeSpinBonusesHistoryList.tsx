import { useEffect } from 'react';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { BonusHunterWrapper, SelfExcludedWrapper } from '@namespace/common';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../../account';
import { EmptyBonusHistoryList } from '../../common/EmptyBonusHistoryList';
import { FreeSpinBonusCard } from '../../common/FreeSpinBonusCard';
import { useFreeSpinBonusesHistoryFetchCallbacks } from '../../hooks/useFreeSpinBonusesHistoryFetchCallbacks';
import { useBonusesStore } from '../../store';

import styles from './index.module.css';

const FreeSpinBonusesHistoryList = () => {
  const { t, f } = useI18n();
  const freeSpinBonusesHistory = useBonusesStore('freeSpinBonusesHistory');
  const { ids: bonusesIds, totalCount } = freeSpinBonusesHistory;
  const logAmplitude = useLogAmplitude();
  const registrationDate = useUserStore('registrationDate');
  const formattedRegistrationDate = f
    .getDateTime({ date: registrationDate?.replace('Z', '') }) // time on UTC-0
    .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingMoreBonuses,
    isFetchingBonuses
  } = useFreeSpinBonusesHistoryFetchCallbacks();

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUSES_OPEN,
      attributes: {
        bonus_tab: 'freespins',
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
      {!bonusesIds.length && (
        <EmptyBonusHistoryList
          title={t('account.bonusCard.freespins.emptyHistoryList')}
        />
      )}
      {bonusesIds.length > 0 && (
        <Box component={PersonalOfficeWrapper} direction="column">
          {bonusesIds.map((id) => (
            <FreeSpinBonusCard bonusId={id} key={id} />
          ))}
          {totalCount > bonusesIds.length && (
            <Button
              size="m"
              actionType="color3"
              intent="quaternary"
              onClick={loadMoreBonusesHistoryList}
              className={styles.showMoreButton}
              processing={isFetchingMoreBonuses}
            >
              {t('account.bonusCard.freespins.showMore')}
            </Button>
          )}
        </Box>
      )}
    </>
  );
};

const WrappedFreeSpinBonusesHistoryList = () => (
  <SelfExcludedWrapper>
    <BonusHunterWrapper>
      <FreeSpinBonusesHistoryList />
    </BonusHunterWrapper>
  </SelfExcludedWrapper>
);

export default WrappedFreeSpinBonusesHistoryList;
