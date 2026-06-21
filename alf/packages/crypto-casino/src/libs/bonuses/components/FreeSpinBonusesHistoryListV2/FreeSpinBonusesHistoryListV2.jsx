import { useEffect } from 'react';
import { noop } from 'lodash-es';
import { SkeletTable } from '@alf/uikit';
import {
  useBonusesStore,
  useFreeSpinBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import FreeSpinBonusCard from '../FreeSpinBonusCard';

import styles from './index.module.css';

const FreeSpinBonusesHistoryListV2 = ({ setIsEmptyList = noop }) => {
  const freeSpinBonusesHistory = useBonusesStore('freeSpinBonusesHistory');
  const { ids: bonusesIds } = freeSpinBonusesHistory;

  const { loadBonusesHistoryList, isFetchingBonuses, isInitialLoaded } =
    useFreeSpinBonusesHistoryFetchCallbacks();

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
        skeletItems={5}
        withoutWrapper={true}
        classNames={{
          classNameItem: styles.skeletItem
        }}
      />
    );
  }

  if (!bonusesIds.length) {
    return null;
  }

  return bonusesIds.map((id) => <FreeSpinBonusCard bonusId={id} key={id} />);
};

export default FreeSpinBonusesHistoryListV2;
