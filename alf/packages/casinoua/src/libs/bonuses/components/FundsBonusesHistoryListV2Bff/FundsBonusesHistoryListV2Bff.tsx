import { FC, useEffect } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import {
  BFF_BONUS_SECTIONS,
  CrmFundsBonusType,
  NormalizedBsBonusType,
  useBffBonusesHistoryFetchCallbacks,
  useBonusesStore
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import BsBonusCard from '../BsBonusCard';
import FundsBonusCard from '../FundsBonusCard';

import styles from './index.module.css';

type FundsBonusesHistoryListV2BffType = {
  title: string;
  setIsEmptyList: () => void;
};

const FundsBonusesHistoryListV2Bff: FC<FundsBonusesHistoryListV2BffType> = ({
  title,
  setIsEmptyList = noop
}) => {
  const { t } = useI18n();
  const bffBonusesHistory = useBonusesStore('bffBonusesHistory');
  const fundsBonusesHistory =
    bffBonusesHistory.sections[BFF_BONUS_SECTIONS.FUNDS];
  const { data: bonusesData } = bffBonusesHistory;
  const { ids: bonusesIds, isNextPageExist } = fundsBonusesHistory;
  const bonusesList = bonusesIds.map(
    (id) => bonusesData[id] as NormalizedBsBonusType | CrmFundsBonusType
  );
  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isInitialLoaded
  } = useBffBonusesHistoryFetchCallbacks({
    bonusSection: BFF_BONUS_SECTIONS.FUNDS
  });

  const isEmptyList = !bonusesIds.length && isInitialLoaded;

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
            {bonusesList.map(({ bonusId, isBsBonus }) =>
              isBsBonus ? (
                <BsBonusCard key={bonusId} bonusId={bonusId} />
              ) : (
                <FundsBonusCard key={bonusId} bonusId={bonusId} />
              )
            )}

            {isNextPageExist && (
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

export default FundsBonusesHistoryListV2Bff;
