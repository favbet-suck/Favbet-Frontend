import { useEffect } from 'react';
import { useDeviceStore } from '@namespace/device';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  usePrevious
} from '@namespace/helpers';
import { useUserOptions } from '@namespace/user/src/store';
import { betslipActions, useBasketField, useBetslipStore } from '../../store';

const { SET_FAST_BET } = betslipActions;

const useBetSlipFastBet = ({
  isBetSlipOpen,
  setBetSlipOpen,
  disableFastBet
}) => {
  const { bets, fastBet } = useBetslipStore(['bets', 'fastBet']);
  const { quickbet } = useUserOptions(['quickbet']);
  const { isDesktop } = useDeviceStore();
  const minBet = useBasketField('min_bet');

  const betsLength = bets.length;
  const prevBetsLength = usePrevious(bets.length);
  const { isQuickBetEnabled } = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.QUICK_BET_ENABLED,
    {
      isQuickBetEnabled: true
    }
  );

  useEffect(() => {
    if (
      quickbet &&
      !isDesktop &&
      betsLength === 1 &&
      prevBetsLength === 0 &&
      isQuickBetEnabled &&
      !disableFastBet
    ) {
      SET_FAST_BET(true);
      setBetSlipOpen(true);
    }
  }, [
    isDesktop,
    betsLength,
    prevBetsLength,
    setBetSlipOpen,
    minBet,
    quickbet,
    isQuickBetEnabled,
    disableFastBet
  ]);

  useEffect(() => {
    if ((!isBetSlipOpen || betsLength > 1 || betsLength === 0) && fastBet) {
      SET_FAST_BET(false);
    }
  }, [isBetSlipOpen, fastBet, betsLength]);
};

export default useBetSlipFastBet;
