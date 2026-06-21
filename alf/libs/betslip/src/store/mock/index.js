const defaultAuthData = {
  hash: 'mock',
  freerisk_bet: true,
  type_changes: 2,
  is_auth: true,
  uid: 20
};
const emptyNotAuth = {
  betslip: {
    time_stamp: null,
    hash: null,
    bets: [],
    action_candidate: [],
    max_express_coef: null,
    message: '',
    action_time: null,
    vip: false,
    matched_bets: false,
    preorder: true,
    notify: true,
    bonus_rate: 0,
    bonus_type: 0,
    min_bet: 0,
    tax_sum3: 0,
    tax_rate3: 0,
    tax_type3: 0,
    tax_sum2: 0,
    tax_rate2: 0,
    tax_type2: 0,
    tax_sum: 0,
    tax_rate: 0,
    tax_type: 0,
    freerisk_card: false,
    freerisk_used: false,
    freerisk_bet: false,
    service_id: 31,
    bet: 0,
    max_bet: 0,
    bet_sum_in: 0,
    coef_type: 'decimal',
    coef: 0,
    min_win_sum_out_taxes: 0,
    sum_out_taxes: 0,
    sum_in_taxes: 0,
    bet_sum_nalog: 0,
    bet_sum_win: 0,
    bet_ispaid: false,
    bet_rsum_out: 0,
    bet_result: null,
    bet_sum_out: 0,
    min_win: null,
    error: [],
    variants: [],
    selected_variants: [],
    count_variants: 0,
    count_items: 0,
    type_changes: 1,
    is_processing: false,
    one_click: false,
    one_click_allowed: false,
    types: [1, 2, 4],
    select_type: null,
    type: 1,
    currency: 'RON',
    action: 'sync',
    is_auth: false,
    uid: null,
    ticket_id: null,
    number: 0,
    id: null
  }
};
const emptyAuth = {
  betslip: {
    ...emptyNotAuth.betslip,
    ...defaultAuthData
  }
};
const mockBetData = {
  event_group: 1,
  tournament_name: 'tournament_name',
  choose: true,
  fixed: false,
  bet_calc_result: null,
  result_total: 'undefined',
  bet_result_total: 'undefined',
  max_bet: 0,
  result_type_name: 'Full Time',
  outcome_type_id: 1,
  outcome_short_name: '1',
  outcome_name: 'outcome_name',
  outcome_coef: 1.49,
  market_template_id: 1,
  market_id: 918078998,
  market_name: '1 X 2',
  event_dt: 1612722600,
  category_name: 'category_name',
  sport_name: 'Soccer',
  sport_id: 1,
  error: [],
  event_line_position: 23380,
  event_name: 'event_name',
  event_id: 30592485,
  service_id: 0,
  id: 2410857089
};
const pushFirst = {
  betslip: {
    '=': {
      id: 205685,
      action: 'push',
      count_items: 1,
      count_variants: 1,
      min_win_sum_out_taxes: null,
      coef: 1.49,
      max_bet: 2877.55,
      min_bet: 1,
      bets: {
        '=': [
          {
            0: {
              '+': {
                ...mockBetData
              }
            }
          }
        ]
      },
      time_stamp: 63779735600
    }
  }
};
const pushSecond = {
  betslip: {
    '=': {
      type: 2,
      count_items: 2,
      count_variants: 2,
      coef: 2.3244000000000002,
      max_bet: 9591.84,
      max_express_coef: 2.32,
      bets: {
        '=': [
          {
            0: {
              '+': {
                ...mockBetData,
                market_id: 917369485,
                event_line_position: 21463,
                event_id: 30571858
              }
            }
          }
        ]
      },
      time_stamp: 63779735714
    }
  }
};
const pushThird = {
  betslip: {
    '=': {
      count_items: 3,
      count_variants: 3,
      coef: 3.440112,
      max_bet: 979.17,
      max_express_coef: 3.44,
      bets: {
        '=': [
          {
            0: {
              '+': {
                ...mockBetData,
                outcome_type_id: 3,
                outcome_short_name: '2',
                market_id: 919373971,
                event_line_position: 14003,
                event_id: 30637716,
                id: 2414323243
              }
            }
          }
        ]
      },
      time_stamp: 63779735778
    }
  }
};

export const betslipData = {
  emptyNotAuth,
  emptyAuth,
  pushFirst,
  pushSecond,
  pushThird,
  selectComplexSystemType: {
    betslip: {
      '=': {
        action: 'select_complex_system_type',
        type: 4,
        select_type: 4,
        count_variants: 0,
        variants: {
          '=': [
            {
              2: {
                '+': 3
              }
            },
            {
              1: {
                '+': 2
              }
            },
            {
              0: {
                '+': 1
              }
            }
          ]
        },
        error: {
          '=': [
            {
              0: {
                '+': {
                  c: 1037,
                  m: 'Wrong number of combinations in the system bet'
                }
              }
            }
          ]
        },
        coef: 0,
        max_bet: 0,
        max_express_coef: null,
        time_stamp: 63779735844
      }
    }
  },
  selectVariants: {
    betslip: {
      '=': {
        selected_variants: {
          '=': [
            {
              0: {
                '+': 1
              }
            }
          ]
        },
        error: {
          '=': [
            {
              0: '-'
            }
          ]
        },
        min_win: 0,
        min_win_sum_out_taxes: 0,
        max_bet: 979.17,
        time_stamp: 63779735954
      }
    }
  }
};

const firstBetOutcome = {
  event_group: 1,
  tournament_name: 'tournament_name',
  choose: true,
  fixed: false,
  bet_calc_result: null,
  result_total: 'undefined',
  bet_result_total: 'undefined',
  max_bet: 0,
  result_type_name: 'Full Time',
  outcome_type_id: 1,
  outcome_short_name: '1',
  outcome_name: 'outcome_name',
  outcome_coef: 1.49,
  market_template_id: 1,
  market_id: 918078998,
  market_name: '1 X 2',
  event_dt: 1612722600,
  category_name: 'category_name',
  sport_name: 'Soccer',
  sport_id: 1,
  error: [],
  event_line_position: 23380,
  event_name: 'event_name',
  event_id: 30592485,
  service_id: 0,
  id: 2410857089
};
const secondBetOutcome = {
  ...firstBetOutcome,
  market_id: 917369485,
  event_line_position: 21463,
  event_id: 30571858,
  id: 2409047976
};
const thirdBetOutcome = {
  ...firstBetOutcome,
  outcome_type_id: 3,
  outcome_short_name: '2',
  market_id: 919373971,
  event_line_position: 14003,
  event_id: 30637716,
  id: 2414323243
};
const firstBetNormalized = {
  ...firstBetOutcome,
  isBonus: false,
  isCoefDown: false,
  isCoefUp: false,
  isSuspended: false,
  outcome_id: 2410857089,
  outcomes: [
    {
      ...firstBetOutcome,
      outcome_id: 2410857089
    }
  ]
};
const secondBetNormalized = {
  ...secondBetOutcome,
  isBonus: false,
  isCoefDown: false,
  isCoefUp: false,
  isSuspended: false,
  outcome_id: 2409047976,
  outcomes: [
    {
      ...secondBetOutcome,
      outcome_id: 2409047976
    }
  ]
};
const thirdBetNormalized = {
  ...thirdBetOutcome,
  isBonus: false,
  isCoefDown: false,
  isCoefUp: false,
  isSuspended: false,
  outcome_id: 2414323243,
  outcomes: [
    {
      ...thirdBetOutcome,
      outcome_id: 2414323243
    }
  ]
};

const emptyNotAuthNormalized = {
  bets: [],
  choosenBets: [],
  basket: {
    time_stamp: null,
    hash: null,
    bets: [],
    action_candidate: [],
    max_express_coef: null,
    message: '',
    action_time: null,
    vip: false,
    matched_bets: false,
    preorder: true,
    notify: true,
    bonus_rate: 0,
    bonus_type: 0,
    min_bet: 0,
    tax_sum3: 0,
    tax_rate3: 0,
    tax_type3: 0,
    tax_sum2: 0,
    tax_rate2: 0,
    tax_type2: 0,
    tax_sum: 0,
    tax_rate: 0,
    tax_type: 0,
    freerisk_card: false,
    freerisk_used: false,
    freerisk_bet: false,
    service_id: 31,
    bet: 0,
    max_bet: 0,
    bet_sum_in: 0,
    coef_type: 'decimal',
    coef: 0,
    min_win_sum_out_taxes: 0,
    sum_out_taxes: 0,
    sum_in_taxes: 0,
    bet_sum_nalog: 0,
    bet_sum_win: 0,
    bet_ispaid: false,
    bet_rsum_out: 0,
    bet_result: null,
    bet_sum_out: 0,
    min_win: null,
    error: [],
    variants: [],
    selected_variants: [],
    count_variants: 0,
    count_items: 0,
    type_changes: 1,
    is_processing: false,
    one_click: false,
    one_click_allowed: false,
    types: [1, 2, 4],
    select_type: null,
    type: 1,
    currency: 'RON',
    action: 'sync',
    is_auth: false,
    uid: null,
    ticket_id: null,
    number: 0,
    id: null
  },
  isCoefChanged: false,
  validBets: [],
  isComplexSystem: false,
  isProcessing: false,
  isDone: false,
  isPreOrderDone: false,
  isOneClickBet: false,
  vipTime: null,
  isVip: false,
  defaultState: {
    betslip: {
      time_stamp: null,
      hash: null,
      bets: [],
      action_candidate: [],
      max_express_coef: null,
      message: '',
      action_time: null,
      vip: false,
      matched_bets: false,
      preorder: true,
      notify: true,
      bonus_rate: 0,
      bonus_type: 0,
      min_bet: 0,
      tax_sum3: 0,
      tax_rate3: 0,
      tax_type3: 0,
      tax_sum2: 0,
      tax_rate2: 0,
      tax_type2: 0,
      tax_sum: 0,
      tax_rate: 0,
      tax_type: 0,
      freerisk_card: false,
      freerisk_used: false,
      freerisk_bet: false,
      service_id: 31,
      bet: 0,
      max_bet: 0,
      bet_sum_in: 0,
      coef_type: 'decimal',
      coef: 0,
      min_win_sum_out_taxes: 0,
      sum_out_taxes: 0,
      sum_in_taxes: 0,
      bet_sum_nalog: 0,
      bet_sum_win: 0,
      bet_ispaid: false,
      bet_rsum_out: 0,
      bet_result: null,
      bet_sum_out: 0,
      min_win: null,
      error: [],
      variants: [],
      selected_variants: [],
      count_variants: 0,
      count_items: 0,
      type_changes: 1,
      is_processing: false,
      one_click: false,
      one_click_allowed: false,
      types: [1, 2, 4],
      select_type: null,
      type: 1,
      currency: 'RON',
      action: 'sync',
      is_auth: false,
      uid: null,
      ticket_id: null,
      number: 0,
      id: null
    }
  },
  errors: {},
  basketErrors: {},
  hasErrors: false,
  showPreorder: false
};
const emptyAuthNormalized = {
  ...emptyNotAuthNormalized,
  basket: {
    ...emptyNotAuthNormalized.basket,
    ...defaultAuthData
  },
  defaultState: {
    ...emptyNotAuthNormalized.defaultState,
    betslip: {
      ...emptyNotAuthNormalized.defaultState.betslip,
      ...defaultAuthData
    }
  }
};
const pushFirstNormalized = {
  ...emptyAuthNormalized,
  bets: [firstBetNormalized],
  choosenBets: [firstBetNormalized],
  basket: {
    ...emptyAuthNormalized.basket,
    time_stamp: 63779735600,
    bets: [firstBetOutcome],
    min_bet: 1,
    max_bet: 2877.55,
    coef: 1.49,
    min_win_sum_out_taxes: null,
    count_variants: 1,
    count_items: 1,
    action: 'push',
    id: 205685
  },
  validBets: [firstBetNormalized],
  defaultState: {
    ...emptyAuthNormalized.defaultState,
    betslip: {
      ...emptyAuthNormalized.defaultState.betslip,
      time_stamp: 63779735600,
      bets: [firstBetOutcome],
      min_bet: 1,
      max_bet: 2877.55,
      coef: 1.49,
      min_win_sum_out_taxes: null,
      count_variants: 1,
      count_items: 1,
      action: 'push',
      id: 205685
    }
  }
};
const pushSecondNormalized = {
  ...pushFirstNormalized,
  bets: [secondBetNormalized, firstBetNormalized],
  choosenBets: [secondBetNormalized, firstBetNormalized],
  basket: {
    ...pushFirstNormalized.basket,
    time_stamp: 63779735714,
    bets: [secondBetOutcome, firstBetOutcome],
    max_express_coef: 2.32,
    max_bet: 9591.84,
    coef: 2.3244000000000002,
    count_variants: 2,
    count_items: 2,
    type: 2
  },
  validBets: [secondBetNormalized, firstBetNormalized],
  defaultState: {
    ...pushFirstNormalized.defaultState,
    betslip: {
      ...pushFirstNormalized.defaultState.betslip,
      time_stamp: 63779735714,
      bets: [secondBetOutcome, firstBetOutcome],
      max_express_coef: 2.32,
      max_bet: 9591.84,
      coef: 2.3244000000000002,
      count_variants: 2,
      count_items: 2,
      type: 2
    }
  }
};
const pushThirdNormalized = {
  ...pushSecondNormalized,
  bets: [thirdBetNormalized, secondBetNormalized, firstBetNormalized],
  choosenBets: [thirdBetNormalized, secondBetNormalized, firstBetNormalized],
  basket: {
    ...pushSecondNormalized.basket,
    time_stamp: 63779735778,
    bets: [thirdBetOutcome, secondBetOutcome, firstBetOutcome],
    max_express_coef: 3.44,
    max_bet: 979.17,
    coef: 3.440112,
    count_variants: 3,
    count_items: 3
  },
  validBets: [thirdBetNormalized, secondBetNormalized, firstBetNormalized],
  defaultState: {
    ...pushSecondNormalized.defaultState,
    betslip: {
      ...pushSecondNormalized.defaultState.betslip,
      time_stamp: 63779735778,
      bets: [thirdBetOutcome, secondBetOutcome, firstBetOutcome],
      max_express_coef: 3.44,
      max_bet: 979.17,
      coef: 3.440112,
      count_variants: 3,
      count_items: 3
    }
  }
};
const selectComplexNormalize = {
  ...pushThirdNormalized,
  basket: {
    ...pushThirdNormalized.basket,
    time_stamp: 63779735844,
    max_express_coef: null,
    max_bet: 0,
    coef: 0,
    error: [
      {
        c: 1037,
        m: 'Wrong number of combinations in the system bet'
      }
    ],
    variants: [1, 2, 3],
    count_variants: 0,
    select_type: 4,
    type: 4,
    action: 'select_complex_system_type'
  },
  isComplexSystem: true,
  defaultState: {
    ...pushThirdNormalized.defaultState,
    betslip: {
      ...pushThirdNormalized.defaultState.betslip,
      time_stamp: 63779735844,
      max_express_coef: null,
      max_bet: 0,
      coef: 0,
      error: [
        {
          c: 1037,
          m: 'Wrong number of combinations in the system bet'
        }
      ],
      variants: [1, 2, 3],
      count_variants: 0,
      select_type: 4,
      type: 4,
      action: 'select_complex_system_type'
    }
  },
  basketErrors: {
    errors: [
      {
        c: 1037,
        m: 'Wrong number of combinations in the system bet'
      }
    ],
    basketErrorCodes: [1037]
  },
  hasErrors: true
};
const selectVariantsNormalize = {
  ...selectComplexNormalize,
  basket: {
    ...selectComplexNormalize.basket,
    time_stamp: 63779735954,
    max_bet: 979.17,
    min_win_sum_out_taxes: 0,
    min_win: 0,
    error: [],
    selected_variants: [1]
  },
  defaultState: {
    ...selectComplexNormalize.defaultState,
    betslip: {
      ...selectComplexNormalize.defaultState.betslip,
      time_stamp: 63779735954,
      max_bet: 979.17,
      min_win_sum_out_taxes: 0,
      min_win: 0,
      error: [],
      selected_variants: [1]
    }
  },
  basketErrors: {},
  hasErrors: false
};

export const betslipDataNormalized = {
  emptyNotAuth: emptyNotAuthNormalized,
  emptyAuth: emptyAuthNormalized,
  pushFirst: pushFirstNormalized,
  pushSecond: pushSecondNormalized,
  pushThird: pushThirdNormalized,
  selectComplexSystemType: selectComplexNormalize,
  selectVariants: selectVariantsNormalize
};
