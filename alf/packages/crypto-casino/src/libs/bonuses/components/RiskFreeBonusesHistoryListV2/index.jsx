import { useEffect } from 'react';
import { noop } from 'lodash-es';
import { SkeletTable } from '@alf/uikit';
import {
  useBonusesStore,
  useRiskFreeBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import { RiskFreeBonusCard } from '../RiskFreeBonusCard';

import styles from './index.module.css';

export const RiskFreeBonusesHistoryListV2 = ({ setIsEmptyList = noop }) => {
  const riskFreeBonusesHistory = useBonusesStore('riskFreeBonusesHistory');
  const { ids: bonusesIds } = riskFreeBonusesHistory;

  const { loadBonusesList, isFetchingBonuses } =
    useRiskFreeBonusesHistoryFetchCallbacks();
  const isEmptyList = !bonusesIds.length;

  useEffect(() => {
    if (isEmptyList) {
      setIsEmptyList();
    }
  }, [isEmptyList]);

  useEffect(() => {
    loadBonusesList();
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

  if (!bonusesIds.length) {
    return null;
  }

  return bonusesIds.map((bonusId) => (
    <RiskFreeBonusCard key={bonusId} bonusId={bonusId} />
  ));
};
