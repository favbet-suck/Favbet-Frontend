import { BetslipError, BetslipStatus, OddsType, OutcomeId } from './base';
import type { Basket, BasketErrors } from './basket';
import type { Bet } from './bet';

export type BetslipStore = {
  basket: Basket;
  basketErrors: BasketErrors;
  bets: Bet[];
  choosenBets: Bet[];
  defaultState: {
    betslip: Basket;
  };
  errors: Record<OutcomeId, BetslipError>;
  fastBet: boolean;
  hasErrors: boolean;
  isBetSlipTabOpen: boolean;
  isChanceBet: boolean;
  isCoefChanged: boolean;
  isComplexSystem: boolean;
  isDone: boolean;
  isLoaded: boolean;
  isOneClickBet: boolean;
  isOpen: boolean;
  isPreOrderDone: boolean;
  isProcessing: boolean;
  isSettingsOpen: boolean;
  isShowRepeatBet: boolean;
  isValidatingAmount: boolean;
  isVip: boolean;
  needsAccept: boolean;
  oddsType?: OddsType;
  outcomeClickCounter: number;
  selectedOddsType: OddsType | null;
  showPreorder: boolean;
  status: BetslipStatus;
  unvalidatedBetAmount: number | null;
  validBets: Bet[];
  vipTime: unknown | null;
};
