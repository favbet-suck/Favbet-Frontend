import type { Bet } from '@namespace/betslip/src/store/types/bet';

export const mockBetData: Bet = {
  bet_calc_result: null,
  bet_result_total: '',
  category_name: '',
  choose: false,
  event_dt: 0,
  event_group: 0,
  event_id: 0,
  event_line_position: 0,
  event_name: '',
  fixed: false,
  id: 0,
  isBonus: false,
  isCoefDown: false,
  isCoefUp: false,
  isSuspended: false,
  market_id: 0,
  market_name: '',
  market_template_id: 0,
  max_bet: 0,
  outcome_coef: 0,
  outcome_id: 0,
  outcome_name: '',
  outcome_short_name: '',
  outcome_type_id: 0,
  outcomes: [],
  result_total: '',
  result_type_name: '',
  service_id: 0,
  sport_id: 0,
  sport_name: '',
  tournament_name: ''
};

export const createMockBetData = (id: number) => ({
  ...mockBetData,
  outcome_id: id
});
