import { DateSelect } from '@namespace/common';
import {
  DATES_OPTION_FILTER,
  FILTER_ALL_OPTION,
  FILTER_FIELDS,
  INITIAL_DATE_FILTER_FIELD_STATE,
  TRANSACTIONS_STATUS_FILTER,
  TRANSACTIONS_TYPE_FILTER
} from '../../constants';

export const getFilterFieldsConfig = ({
  amountFilterOptions = [],
  usedSidList
}) => [
  {
    key: FILTER_FIELDS.STATUS,
    'data-role': 'payments-state-filter',
    label: 'web.transaction_history.filter.status',
    options: TRANSACTIONS_STATUS_FILTER
  },
  {
    key: FILTER_FIELDS.TYPE,
    'data-role': 'payments-type-filter',
    label: 'web.transaction_history.filter.type',
    options: TRANSACTIONS_TYPE_FILTER
  },
  {
    key: FILTER_FIELDS.WALLET,
    'data-role': 'payments-wallet-filter',
    label: 'web.transaction_history.filter.wallet',
    options: [
      {
        ...FILTER_ALL_OPTION,
        label: 'web.balance.deposithistory.filter_all'
      },
      ...usedSidList
    ]
  },
  {
    key: FILTER_FIELDS.AMOUNT,
    'data-role': 'payments-amount-filter',
    label: 'web.transaction_history.filter.amount',
    options: amountFilterOptions
  },
  {
    key: FILTER_FIELDS.DATE_OPTION_ID,
    'data-role': 'payments-dateOptionId-filter',
    label: 'web.transaction_history.filter.date',
    options: DATES_OPTION_FILTER,
    defaultValue: INITIAL_DATE_FILTER_FIELD_STATE,
    Component: DateSelect
  }
];
