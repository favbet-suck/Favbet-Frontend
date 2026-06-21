import type {
  EventId,
  MarketId,
  MarketTemplateId,
  OutcomeId,
  OutcomeTypeId,
  ServiceId,
  SportId
} from '@namespace/sports/src/store/types';
import type { BetId } from './base';
import type { Outcome } from './outcome';

export type Bet = {
  bet_calc_result: unknown | null;
  bet_result_total: string; // todo: create enum type
  category_name: string;
  choose: boolean;
  event_dt: number;
  event_group: number;
  event_id: EventId;
  event_line_position: number;
  event_name: string;
  fixed: boolean;
  id: BetId;
  isBonus: boolean;
  isCoefDown: boolean;
  isCoefUp: boolean;
  isSuspended: boolean;
  market_id: MarketId;
  market_name: string;
  market_template_id: MarketTemplateId;
  max_bet: number;
  outcome_coef: number;
  outcome_id: OutcomeId;
  outcome_name: string;
  outcome_short_name: string;
  outcome_type_id: OutcomeTypeId;
  outcomes: Outcome[]; // todo: use from sports store
  result_total: string; // todo: create enum type
  result_type_name: string;
  service_id: ServiceId;
  sport_id: SportId;
  sport_name: string;
  tournament_name: string;
};
