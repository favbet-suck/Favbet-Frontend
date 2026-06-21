import { FC, useEffect } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import {
  useBonusesStore,
  useFreeSpinBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import FreeSpinBonusCard from '../FreeSpinBonusCard';

import styles from './index.module.css';

type FreeSpinBonusesHistoryListV2Type = {
  title: string;
  setIsEmptyList: () => void;
};

const FreeSpinBonusesHistoryListV2: FC<FreeSpinBonusesHistoryListV2Type> = ({
  title,
  setIsEmptyList = noop
}) => {
  const { t } = useI18n();
  const freeSpinBonusesHistory = useBonusesStore('freeSpinBonusesHistory');
  const { ids: bonusesIds, totalCount } = freeSpinBonusesHistory;

  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingMoreBonuses,
    isFetchingBonuses,
    isInitialLoaded
  } = useFreeSpinBonusesHistoryFetchCallbacks();

  const isEmptyList = !bonusesIds.length && isInitialLoaded;

  useEffect(() => {
    loadBonusesHistoryList();
  }, []);

  useEffect(() => {
    if (isEmptyList) {
      setIsEmptyList();
    }
  }, [isEmptyList]);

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
              <FreeSpinBonusCard bonusId={id} key={id} />
            ))}

            {totalCount > bonusesIds.length && (
              <BonusListShowMoreButton
                onClick={loadMoreBonusesHistoryList}
                title={t('account.bonusCard.freespins.showMore')}
                isFetching={isFetchingMoreBonuses}
              />
            )}
          </BonusListGridWrapper>
        </>
      )}
    </Box>
  );
};

export default FreeSpinBonusesHistoryListV2;
