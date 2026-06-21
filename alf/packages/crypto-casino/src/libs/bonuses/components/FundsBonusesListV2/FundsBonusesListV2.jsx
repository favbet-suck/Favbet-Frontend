import { useEffect } from 'react';
import { noop } from 'lodash-es';
import { SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  ACCOUNTING_BONUS_TYPES,
  bonusesActions,
  freeSpinStates,
  useBonusesStore,
  useConvertationConfig,
  useFundsBonuses,
  useFundsBonusesFetchCallbacks,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { useBonusesList } from '../../hooks/useBonusesList';
import { BsBonusCard } from '../BsBonusCard';
import FundsBonusCard from '../FundsBonusCard';

import styles from './index.module.css';

const { SET_IS_UPDATE_FUNDS_BONUS_LIST } = bonusesActions;

const FundsBonusesList = ({ setIsEmptyBonusList = noop }) => {
  const { isUpdateFundsBonusList } = useBonusesStore([
    'isUpdateFundsBonusList'
  ]);

  const currency = useGetCurrentCurrency();

  const convertationConfig = useConvertationConfig();

  const { isLoaded: isRatesLoaded } = convertationConfig;

  const isBsWagerActive = useIsBsWagerBonusActive();
  const bonusesList = useFundsBonuses();

  const additionalFilters = { bonusCurrency: currency };

  const { loadBonusesList, isFetchingBonuses, isInitialLoaded } =
    useFundsBonusesFetchCallbacks({
      filterBonusesByCurrency: false,
      additionalFilters
    });

  const { onAfterAccept, fetchCounters } = useBonusesList({
    bonusesType: ACCOUNTING_BONUS_TYPES.FREE_SPIN,
    bonusesList,
    loadBonusesList,
    activationState: freeSpinStates.FREESPIN_ACCEPT_REQUEST,
    loadPreCondition: isRatesLoaded
  });

  useEffect(() => {
    // To update bonuses data on currency update in wallets avoiding loading on first render
    if (isInitialLoaded) {
      logAction(LOG_ACTIONS.PROFILE_BONUS, {
        Category: 'Funds'
      });

      loadBonusesList();
    }
  }, [currency]);

  useEffect(() => {
    if (isInitialLoaded && !bonusesList.length) {
      setIsEmptyBonusList(true);
    }
  }, [bonusesList.length, isInitialLoaded]);

  useEffect(() => {
    if (isUpdateFundsBonusList) {
      fetchCounters();
      loadBonusesList();
      SET_IS_UPDATE_FUNDS_BONUS_LIST(false);
    }
  }, [isUpdateFundsBonusList, SET_IS_UPDATE_FUNDS_BONUS_LIST, fetchCounters]);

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

  return bonusesList.map(({ bonusId, isBsBonus }) =>
    isBsBonus ? (
      <BsBonusCard
        key={bonusId}
        bonusId={bonusId}
        onAccept={onAfterAccept}
        onWagerAccept={onAfterAccept}
        isThereActiveBonus={isBsWagerActive}
      />
    ) : (
      <FundsBonusCard
        key={bonusId}
        bonusId={bonusId}
        onAccept={onAfterAccept}
        onWagerAccept={onAfterAccept}
      />
    )
  );
};

export default FundsBonusesList;
