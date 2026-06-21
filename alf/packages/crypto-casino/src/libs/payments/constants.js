import { FILTER_ALL_VALUE } from '@namespace/common';

export const FILTER_ALL_OPTION = {
  value: FILTER_ALL_VALUE,
  label: 'web.transaction_history.status.all'
};

export const TRANSACTIONS_STATUS_FILTER = [
  FILTER_ALL_OPTION,
  {
    value: 'completed',
    label: 'web.transaction_history.status.completed'
  },
  {
    value: 'pending',
    label: 'web.transaction_history.status.pending'
  },
  {
    value: 'canceled',
    label: 'web.transaction_history.status.canceled'
  }
];

export const TRANSACTIONS_TYPE_FILTER = [
  FILTER_ALL_OPTION,
  {
    value: 'deposit',
    label: 'web.transaction_history.type.deposit'
  },
  {
    value: 'withdrawal',
    label: 'web.transaction_history.type.withdrawal'
  }
];

export const DATES_OPTION_FILTER = [
  {
    value: '90',
    label: 'web.transaction_history.filter.date.past90days'
  },
  {
    value: '60',
    label: 'web.transaction_history.filter.date.past60days'
  },
  {
    value: '30',
    label: 'web.transaction_history.filter.date.past30days'
  },
  {
    value: '7',
    label: 'web.transaction_history.filter.date.past7days'
  },
  {
    value: '1',
    label: 'web.transaction_history.filter.date.past24hours'
  }
];

export const STATUS_TYPES = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  CANCELED: 'canceled'
};

export const FILTER_FIELDS = {
  CURRENCY: 'currency',
  DATE_OPTION_ID: 'dateOptionId',
  TYPE: 'type',
  STATUS: 'status'
};

export const INITIAL_DATE_FILTER_FIELD_STATE = '7';

const PAYMENT_SIDS = {
  BTC: 10374,
  ETH: 10375,
  TETHER: 10372,
  BNB: 10376,
  USDC: 10373,
  TRX: 10377,
  SOL: 10461,
  TON: 10475,
  XRP: 10462,
  LTC: 10463,
  DOGE: 10464,
  BCH: 10465,
  ADA: 10466
};

export const FIAT_IDS = {
  CAD: 1129,
  NOK: 1130,
  NZD: 1144,
  INR: 1131,
  SEK: 1132,
  EUR: 1133,
  NGN: 1145,
  ARS: 1146,
  BRL: 1134,
  CHF: 1135,
  MXN: 1136,
  PEN: 1137,
  PYG: 1147,
  USD: 1138,
  DKK: 1139,
  PLN: 1140,
  HUF: 1141,
  GBP: 1142,
  AUD: 1143
};

const MOONPAY_PAYMENT_SIDS = {
  BTC: 10380,
  ETH: 10381,
  TETHER: 10378,
  BNB: 10382,
  USDC: 10379,
  TRX: 10383,
  SOL: 10468,
  TON: 10513,
  XRP: 10469,
  LTC: 10470,
  DOGE: 10471,
  BCH: 10472,
  ADA: 10473
};

const ALCHEMY_PAYMENT_SIDS = {
  BTC: 10489,
  ETH: 10490,
  TETHER: 10487,
  BNB: 10491,
  USDC: 10488,
  TRX: 10492,
  SOL: 10493,
  TON: 10513,
  XRP: 10494,
  LTC: 10495,
  DOGE: 10496,
  BCH: 10497,
  ADA: 10498
};

const BANXA_PAYMENT_SIDS = {
  BTC: 10501,
  ETH: 10502,
  TETHER: 10499,
  BNB: 10503,
  USDC: 10500,
  TRX: 10504,
  SOL: 10505,
  XRP: 10506,
  LTC: 10507,
  DOGE: 10508,
  BCH: 10509,
  ADA: 10510
};

export const PAYMENT_SERVICES = {
  [PAYMENT_SIDS.BTC]: 'BTC',
  [MOONPAY_PAYMENT_SIDS.BTC]: 'BTC',
  [ALCHEMY_PAYMENT_SIDS.BTC]: 'BTC',
  [PAYMENT_SIDS.ETH]: 'ETH',
  [MOONPAY_PAYMENT_SIDS.ETH]: 'ETH',
  [ALCHEMY_PAYMENT_SIDS.ETH]: 'ETH',
  [PAYMENT_SIDS.TETHER]: 'USDT',
  [MOONPAY_PAYMENT_SIDS.TETHER]: 'USDT',
  [ALCHEMY_PAYMENT_SIDS.TETHER]: 'USDT',
  [PAYMENT_SIDS.BNB]: 'BNB',
  [MOONPAY_PAYMENT_SIDS.BNB]: 'BNB',
  [ALCHEMY_PAYMENT_SIDS.BNB]: 'BNB',
  [PAYMENT_SIDS.USDC]: 'USDC',
  [MOONPAY_PAYMENT_SIDS.USDC]: 'USDC',
  [ALCHEMY_PAYMENT_SIDS.USDC]: 'USDC',
  [PAYMENT_SIDS.TRX]: 'TRX',
  [MOONPAY_PAYMENT_SIDS.TRX]: 'TRX',
  [ALCHEMY_PAYMENT_SIDS.TRX]: 'TRX',
  [BANXA_PAYMENT_SIDS.BTC]: 'BTC',
  [PAYMENT_SIDS.ETH]: 'ETH',
  [MOONPAY_PAYMENT_SIDS.ETH]: 'ETH',
  [BANXA_PAYMENT_SIDS.ETH]: 'ETH',
  [PAYMENT_SIDS.TETHER]: 'USDT',
  [MOONPAY_PAYMENT_SIDS.TETHER]: 'USDT',
  [BANXA_PAYMENT_SIDS.TETHER]: 'USDT',
  [PAYMENT_SIDS.BNB]: 'BNB',
  [MOONPAY_PAYMENT_SIDS.BNB]: 'BNB',
  [BANXA_PAYMENT_SIDS.BNB]: 'BNB',
  [PAYMENT_SIDS.USDC]: 'USDC',
  [MOONPAY_PAYMENT_SIDS.USDC]: 'USDC',
  [BANXA_PAYMENT_SIDS.USDC]: 'USDC',
  [PAYMENT_SIDS.TRX]: 'TRX',
  [MOONPAY_PAYMENT_SIDS.TRX]: 'TRX',
  [BANXA_PAYMENT_SIDS.TRX]: 'TRX',
  [PAYMENT_SIDS.SOL]: 'SOL',
  [PAYMENT_SIDS.TON]: 'TON',
  [PAYMENT_SIDS.XRP]: 'XRP',
  [PAYMENT_SIDS.LTC]: 'LTC',
  [PAYMENT_SIDS.DOGE]: 'DOGE',
  [PAYMENT_SIDS.BCH]: 'BCH',
  [PAYMENT_SIDS.ADA]: 'ADA',
  [MOONPAY_PAYMENT_SIDS.SOL]: 'SOL',
  [MOONPAY_PAYMENT_SIDS.TON]: 'TON',
  [MOONPAY_PAYMENT_SIDS.XRP]: 'XRP',
  [MOONPAY_PAYMENT_SIDS.LTC]: 'LTC',
  [MOONPAY_PAYMENT_SIDS.DOGE]: 'DOGE',
  [MOONPAY_PAYMENT_SIDS.BCH]: 'BCH',
  [MOONPAY_PAYMENT_SIDS.ADA]: 'ADA',
  [ALCHEMY_PAYMENT_SIDS.SOL]: 'SOL',
  [ALCHEMY_PAYMENT_SIDS.TON]: 'TON',
  [ALCHEMY_PAYMENT_SIDS.XRP]: 'XRP',
  [ALCHEMY_PAYMENT_SIDS.LTC]: 'LTC',
  [ALCHEMY_PAYMENT_SIDS.DOGE]: 'DOGE',
  [ALCHEMY_PAYMENT_SIDS.BCH]: 'BCH',
  [ALCHEMY_PAYMENT_SIDS.ADA]: 'ADA',
  [FIAT_IDS.CAD]: 'CAD',
  [FIAT_IDS.NOK]: 'NOK',
  [FIAT_IDS.NZD]: 'NZD',
  [FIAT_IDS.INR]: 'INR',
  [FIAT_IDS.SEK]: 'SEK',
  [FIAT_IDS.EUR]: 'EUR',
  [FIAT_IDS.NGN]: 'NGN',
  [FIAT_IDS.ARS]: 'ARS',
  [FIAT_IDS.BRL]: 'BRL',
  [FIAT_IDS.CHF]: 'CHF',
  [FIAT_IDS.MXN]: 'MXN',
  [FIAT_IDS.PEN]: 'PEN',
  [FIAT_IDS.PYG]: 'PYG',
  [FIAT_IDS.USD]: 'USD',
  [FIAT_IDS.DKK]: 'DKK',
  [FIAT_IDS.PLN]: 'PLN',
  [FIAT_IDS.HUF]: 'HUF',
  [FIAT_IDS.GBP]: 'GBP',
  [FIAT_IDS.AUD]: 'AUD',
  [BANXA_PAYMENT_SIDS.SOL]: 'SOL',
  [BANXA_PAYMENT_SIDS.XRP]: 'XRP',
  [BANXA_PAYMENT_SIDS.LTC]: 'LTC',
  [BANXA_PAYMENT_SIDS.DOGE]: 'DOGE',
  [BANXA_PAYMENT_SIDS.BCH]: 'BCH',
  [BANXA_PAYMENT_SIDS.ADA]: 'ADA'
};

export const PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL =
  'accounting_error_passport_not_verified_for_withdrawal_1042';
export const AMOUNT_IS_GREATER_THAN_BALANCE_ERROR_CODE = 'accounting_error_116';
export const AMOUNT_IS_GREATER_THAN_MAX_LIMIT_ERROR_CODE =
  'pgn_amount_is_greater_than_max_amount';
export const AMOUNT_IS_LESS_THAN_MIN_LIMIT_ERROR_CODE =
  'pgn_amount_is_less_than_min_amount';

export const PAYMENT_METHODS_DEFAULT_TYPE = 'BASIC_CARD';

export const PAYMENT_METHODS_TYPE = {
  INTERAC: 'INTERAC',
  OPENBANKING: 'OPENBANKING',
  SEPA: 'SEPA',
  BANK_TRANSFER: 'bank_transfer',
  PIX: 'PIX'
};

export const APPLE_PAY_POSSIBLE_NAMES = [
  'APPLE_PAY',
  'APPLEPAY',
  'apple_pay',
  'applepay'
];

export const PAYMENT_METHODS_COUNTRY_CONFIG = {
  DE: {
    DEPOSIT: [
      'BASIC_CARD',
      'APPLE_PAY',
      'GOOGLEPAY',
      'SOFORT',
      'KLARNA',
      'OPENBANKING',
      'SKRILL',
      'NETELLER',
      'PAYSAFECARD',
      'SEPA'
    ],
    WITHDRAW: ['BASIC_CARD', 'SEPA']
  },
  NO: {
    DEPOSIT: [
      'BASIC_CARD',
      'APPLE_PAY',
      'GOOGLEPAY',
      'OPENBANKING',
      'SKRILL',
      'NETELLER',
      'PAYSAFECARD',
      'SEPA'
    ],
    WITHDRAW: ['BASIC_CARD', 'SEPA']
  },
  PL: {
    DEPOSIT: [
      'BLIK',
      'BASIC_CARD',
      'APPLE_PAY',
      'GOOGLEPAY',
      'SKRILL',
      'NETELLER',
      'PAYSAFECARD',
      'OPENBANKING',
      'SEPA'
    ],
    WITHDRAW: ['BASIC_CARD', 'SEPA']
  },
  CA: {
    DEPOSIT: [
      'INTERAC',
      'BASIC_CARD',
      'APPLE_PAY',
      'GOOGLEPAY',
      'PAYSAFECARD',
      'NETELLER',
      'SKRILL'
    ],
    WITHDRAW: ['INTERAC', 'BASIC_CARD']
  },
  DEFAULT: {
    DEPOSIT: [],
    WITHDRAW: []
  }
};
