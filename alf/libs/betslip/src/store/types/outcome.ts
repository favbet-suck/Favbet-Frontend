import type {
  EventId,
  MarketId,
  MarketTemplateId,
  ServiceId,
  SportId
} from '@namespace/sports/src/store/types';
import type { BetslipError, OutcomeId, OutcomeTypeId } from './base';

export type Outcome = {
  bet_calc_result: unknown | null;
  bet_result_total: string; // todo: to enum type
  category_name: string;
  choose: boolean;
  error: BetslipError[]; // todo: define type
  event_dt: number;
  event_group: number;
  event_id: EventId;
  event_line_position: number;
  event_name: string;
  fixed: boolean;
  id: OutcomeId;
  market_id: MarketId;
  market_name: string;
  market_template_id: MarketTemplateId;
  max_bet: number;
  outcome_coef: number;
  outcome_id: OutcomeId;
  outcome_name: string;
  outcome_short_name: string;
  outcome_type_id: OutcomeTypeId;
  result_total: string; // to enum type
  result_type_name: string;
  service_id: ServiceId;
  sport_id: SportId;
  sport_name: string;
  tournament_name: string;
};
