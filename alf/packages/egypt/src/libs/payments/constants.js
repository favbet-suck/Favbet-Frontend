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
  AMOUNT: 'amount',
  DATE_OPTION_ID: 'dateOptionId',
  TYPE: 'type',
  STATUS: 'status',
  WALLET: 'wallet'
};

export const INITIAL_DATE_FILTER_FIELD_STATE = '7';
