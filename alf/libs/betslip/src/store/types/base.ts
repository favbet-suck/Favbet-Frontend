import { ODDS_TYPE_MAP } from '@namespace/bets/src/constants';
import { BET_SLIP_STATUS_MAP } from '../../constants';

export type BetId = number;

// todo: use from sports store or create global types
export type OutcomeId = number;

export type OutcomeTypeId = number;

export type BasketId = number;

export type OddsType = (typeof ODDS_TYPE_MAP)[keyof typeof ODDS_TYPE_MAP];

export type BetslipStatus =
  (typeof BET_SLIP_STATUS_MAP)[keyof typeof BET_SLIP_STATUS_MAP];

export type BetslipError = {
  c: number;
  m: string;
};
