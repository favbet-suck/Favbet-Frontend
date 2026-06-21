import { useCallback, useEffect } from 'react';
import { noop } from 'lodash-es';
import { SkeletTable } from '@alf/uikit';
import {
  ACCOUNTING_BONUS_TYPES,
  bonusesActions,
  freeSpinStates,
  useFreeSpinBonuses,
  useFreeSpinBonusesFetchCallbacks
} from '@namespace/bonuses';
import { scrollTo } from '@namespace/helpers';
import { useBonusesList } from '../../hooks/useBonusesList';
import FreeSpinBonusCard from '../FreeSpinBonusCard';

import styles from './index.module.css';

const { FETCH_WAGER_BONUSES, SET_IS_UPDATE_FREE_SPIN_BONUS_LIST } =
  bonusesActions;

const FreeSpinBonusesList = ({ setIsEmptyBonusList = noop }) => {
  const { loadBonusesList, isFetchingBonuses, isInitialLoaded } =
    useFreeSpinBonusesFetchCallbacks();

  const { isUpdateFreeSpinBonusList, bonusesList } = useFreeSpinBonuses();

  const { onAfterAccept, fetchCounters, isPreWagerBonusesEnabled } =
    useBonusesList({
      bonusesType: ACCOUNTING_BONUS_TYPES.FREE_SPIN,
      bonusesList,
      loadBonusesList,
      activationState: freeSpinStates.FREESPIN_ACCEPT_REQUEST
    });

  const onAfterWagerAccept = useCallback(() => {
    fetchCounters();
    loadBonusesList();
    FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
    scrollTo({ behavior: 'smooth' });
  }, [fetchCounters, isPreWagerBonusesEnabled, loadBonusesList]);

  useEffect(() => {
    if (isInitialLoaded && !bonusesList.length) {
      setIsEmptyBonusList(true);
    }
  }, [bonusesList.length, isInitialLoaded]);

  useEffect(() => {
    if (isUpdateFreeSpinBonusList) {
      fetchCounters();
      loadBonusesList();
      SET_IS_UPDATE_FREE_SPIN_BONUS_LIST(false);
    }
  }, [
    isUpdateFreeSpinBonusList,
    SET_IS_UPDATE_FREE_SPIN_BONUS_LIST,
    fetchCounters
  ]);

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

  return bonusesList.map(({ freespinId: id }) => (
    <FreeSpinBonusCard
      bonusId={id}
      key={id}
      onAccept={onAfterAccept}
      onWagerAccept={onAfterWagerAccept}
    />
  ));
};

export default FreeSpinBonusesList;
