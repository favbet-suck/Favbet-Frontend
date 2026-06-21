import { useEffect } from 'react';
import { noop } from 'lodash-es';
import { SkeletTable } from '@alf/uikit';
import {
  useFundsBonusesHistory,
  useFundsBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import { BsBonusCard } from '../BsBonusCard';
import FundsBonusCard from '../FundsBonusCard';

import styles from './index.module.css';

const FundsBonusesHistoryListV2 = ({ setIsEmptyList = noop }) => {
  const bonusesHistoryList = useFundsBonusesHistory();
  const { loadBonusesHistoryList, isFetchingBonuses, isInitialLoaded } =
    useFundsBonusesHistoryFetchCallbacks({ filterBonusesByCurrency: false });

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
        skeletItems={5}
        withoutWrapper={true}
        classNames={{
          classNameItem: styles.skeletItem
        }}
      />
    );
  }

  if (!bonusesHistoryList.length) {
    return null;
  }

  return bonusesHistoryList.map(({ bonusId, isBsBonus }) =>
    isBsBonus ? (
      <BsBonusCard key={bonusId} bonusId={bonusId} />
    ) : (
      <FundsBonusCard key={bonusId} bonusId={bonusId} />
    )
  );
};

export default FundsBonusesHistoryListV2;
