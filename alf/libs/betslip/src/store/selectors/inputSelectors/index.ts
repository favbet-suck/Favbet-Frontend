import { BetslipStore } from '../../types/store';

export const selectBasket = (state: BetslipStore) => state.basket;

export const selectBets = (state: BetslipStore) => state.bets;

export const selectUnvalidatedBetAmount = (state: BetslipStore) =>
  state.unvalidatedBetAmount;
