import { FC, Fragment, useEffect } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import {
  PWS_BONUS_TYPE,
  useBonusesStore,
  useFundsBonusesHistory,
  useFundsBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import BsBonusCard from '../BsBonusCard';
import FundsBonusCard from '../FundsBonusCard';
import PwsBonusCard from '../PwsBonusCard';

import styles from './index.module.css';

type FundsBonusesHistoryListV2Type = {
  title: string;
  setIsEmptyList: () => void;
};

const FundsBonusesHistoryListV2: FC<FundsBonusesHistoryListV2Type> = ({
  title,
  setIsEmptyList = noop
}) => {
  const { t } = useI18n();
  const crmFundsBonusesHistory = useBonusesStore('crmFundsBonusesHistory');
  const { ids: crmBonusesIds, totalCount } = crmFundsBonusesHistory;
  const bonusesHistoryList = useFundsBonusesHistory();
  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isInitialLoaded
  } = useFundsBonusesHistoryFetchCallbacks();

  const isEmptyList = !bonusesHistoryList.length && isInitialLoaded;

  useEffect(() => {
    if (isEmptyList) {
      setIsEmptyList();
    }
  }, [isEmptyList]);

  useEffect(() => {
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

  if (!bonusesHistoryList.length) {
    return null;
  }

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      wrapperClassName={styles.POwrapper}
    >
      <BonusesListHeader title={title} />
      {bonusesHistoryList.length > 0 && (
        <>
          <BonusListGridWrapper>
            {bonusesHistoryList.map(({ bonusId, bonusType, isBsBonus }) =>
              isBsBonus ? (
                <Fragment key={bonusId}>
                  {bonusType === PWS_BONUS_TYPE ? (
                    <PwsBonusCard bonusId={bonusId} />
                  ) : (
                    <BsBonusCard bonusId={bonusId} />
                  )}
                </Fragment>
              ) : (
                <FundsBonusCard key={bonusId} bonusId={bonusId} />
              )
            )}

            {totalCount > crmBonusesIds.length && (
              <BonusListShowMoreButton
                onClick={loadMoreBonusesHistoryList}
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

export default FundsBonusesHistoryListV2;
