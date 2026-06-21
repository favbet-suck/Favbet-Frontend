import { mapKeys, snakeCase } from 'lodash-es';
import { DateSelect, FILTER_ALL_VALUE } from '@namespace/common';
import { AmountColumn } from '../components/TransactionsHistory/AmountColumn';
import { TransactionIdColumn } from '../components/TransactionsHistory/TransactionIdColumn';
import {
  DATES_OPTION_FILTER,
  FILTER_ALL_OPTION,
  FILTER_FIELDS,
  INITIAL_DATE_FILTER_FIELD_STATE,
  TRANSACTIONS_STATUS_FILTER,
  TRANSACTIONS_TYPE_FILTER
} from '../constants';

export const getFilterFieldsConfig = (recentCurrencies) => [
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
    key: FILTER_FIELDS.CURRENCY,
    'data-role': 'payments-currency-filter',
    label: 'web.transaction_history.filter.currency',
    options: [FILTER_ALL_OPTION, ...recentCurrencies]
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

export const formatData = (source, t) =>
  source.map(({ direction, id, status, dt, blockchainId, ...rest }) => ({
    status,
    type: t(
      direction === 1
        ? 'web.transaction_history.type.deposit'
        : 'web.transaction_history.type.withdrawal'
    ),
    amount: <AmountColumn {...rest} />,
    dt,
    id: <TransactionIdColumn displayId={blockchainId ?? id} {...rest} />
  }));

export const toSnakeCase = (obj) => {
  if (!obj) {
    return {};
  }

  return mapKeys(obj, (value, key) => snakeCase(key));
};

export const mapUiFilterToApiParams = (uiFilter, apiParams) => {
  const result = toSnakeCase(apiParams);
  const mergeRules = {
    [FILTER_FIELDS.CURRENCY]: 'currency',
    [FILTER_FIELDS.DATE_OPTION_ID]: 'history_days',
    [FILTER_FIELDS.TYPE]: 'direction',
    [FILTER_FIELDS.STATUS]: 'status'
  };

  Object.entries(uiFilter).forEach(([key, value]) => {
    if (value === FILTER_ALL_VALUE) {
      return;
    }

    switch (key) {
      case FILTER_FIELDS.CURRENCY:
        result[mergeRules[key]] = value;
        break;
      case FILTER_FIELDS.DATE_OPTION_ID:
        result[mergeRules[key]] = parseInt(value, 10);
        break;
      case FILTER_FIELDS.TYPE:
        result[mergeRules[key]] = value === 'withdrawal' ? -1 : 1;
        break;
      case FILTER_FIELDS.STATUS:
        result[mergeRules[key]] = value;
        break;
      default:
        null;
    }
  });
  return result;
};

export const createOption = (value) => ({
  value,
  label: value
});

export const sliceMoreCurrenciesData = (arr, startIndex) =>
  arr.length > startIndex ? arr.slice(startIndex, arr.length) : [];

export const findMoreCurrenciesSelected = (arr, selectedId) => {
  return selectedId && arr.find(({ serviceId }) => serviceId === selectedId);
};

export const normalizeAmount = (amount) => {
  const normalizedValue = String(amount).replace(',', '.');
  return parseFloat(normalizedValue);
};

export const convertToEURByRates = (amount, ratesByEUR, currency) => {
  return amount && ratesByEUR[currency]
    ? Math.round((amount / ratesByEUR[currency]) * 100) / 100
    : 0;
};
