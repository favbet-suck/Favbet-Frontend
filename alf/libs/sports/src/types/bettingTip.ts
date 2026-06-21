import { Camelized } from 'humps';

export interface BettingTipDTO {
  event_id: number;
  market_id: number;
  outcome_id: number;
  market_template_id: number;
  result_type_id: number;
  outcome_type_id: number;
  market_code: string;
  recommendation_text: string;
}

export type BettingTip = Camelized<BettingTipDTO>;
