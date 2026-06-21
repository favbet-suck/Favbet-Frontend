import { useEffect, useState } from 'react';
import { noop } from 'lodash-es';
import { SkeletTable } from '@alf/uikit';
import {
  ACCOUNTING_BONUS_TYPES,
  useRiskFreeBonuses,
  useRiskFreeBonusesFetchCallbacks
} from '@namespace/bonuses';
import { riskFreeStates } from '@namespace/bonuses/src/constants';
import { useBonusesList } from '../../hooks/useBonusesList';
import { RiskFreeBonusCard } from '../RiskFreeBonusCard';

import styles from './index.module.css';

export const RiskFreeBonusesList = ({ setIsEmptyBonusList = noop }) => {
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);

  const bonusesList = useRiskFreeBonuses();

  const { loadBonusesList, isFetchingBonuses } =
    useRiskFreeBonusesFetchCallbacks();

  const onLoadBonusesList = async () => {
    await loadBonusesList();
    setIsInitialLoaded(true);
  };

  const { onAfterAccept } = useBonusesList({
    bonusesType: ACCOUNTING_BONUS_TYPES.RISK_FREE,
    bonusesList,
    loadBonusesList: onLoadBonusesList,
    activationState: riskFreeStates.ERF_STATE_ACTIVATION_REQUEST
  });

  useEffect(() => {
    if (isInitialLoaded && !bonusesList.length) {
      setIsEmptyBonusList(true);
    }
  }, [bonusesList.length, isInitialLoaded]);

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

  if (!bonusesList.length) {
    return null;
  }

  return bonusesList.map(({ bonusId }) => (
    <RiskFreeBonusCard
      key={bonusId}
      bonusId={bonusId}
      onAccept={onAfterAccept}
    />
  ));
};
