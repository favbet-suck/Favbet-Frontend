import { FC, useEffect } from 'react';
import { noop } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import {
  BFF_BONUS_SECTIONS,
  useBffBonusesHistoryFetchCallbacks,
  useBonusesStore
} from '@namespace/bonuses';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { BonusesListHeader } from '../../common/BonusesListHeader';
import { BonusListGridWrapper } from '../../common/BonusListGridWrapper';
import { BonusListShowMoreButton } from '../../common/BonusListShowMoreButton';
import { BonusCardByTypeBff } from '../BonusCardByTypeBff';

import styles from './index.module.css';

type FreeSpinBonusesHistoryListV2BffType = {
  title: string;
  setIsEmptyList: () => void;
};

const FreeSpinBonusesHistoryListV2Bff: FC<
  FreeSpinBonusesHistoryListV2BffType
> = ({ title, setIsEmptyList = noop }) => {
  const { t } = useI18n();
  const bffBonusesHistory = useBonusesStore('bffBonusesHistory');
  const freeSpinBonusesHistory =
    bffBonusesHistory.sections[BFF_BONUS_SECTIONS.FREE_SPINS];
  const { ids: bonusesIds, isNextPageExist } = freeSpinBonusesHistory;
  const { isDesktop } = useDeviceStore();

  const {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isInitialLoaded
  } = useBffBonusesHistoryFetchCallbacks({
    bonusSection: BFF_BONUS_SECTIONS.FREE_SPINS
  });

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
              <BonusCardByTypeBff bonusId={id} key={id} />
            ))}
          </BonusListGridWrapper>
        </>
      )}
      {isNextPageExist && isDesktop && (
        <BonusListShowMoreButton
          onClick={loadMoreBonusesHistoryList}
          title={t('account.bonusCard.freespins.showMore')}
          isFetching={isFetchingMoreBonuses}
        />
      )}
    </Box>
  );
};

export default FreeSpinBonusesHistoryListV2Bff;
