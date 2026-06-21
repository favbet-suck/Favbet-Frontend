import { mapKeys, snakeCase } from 'lodash-es';
import { FILTER_ALL_VALUE } from '@namespace/common';
import { FILTER_FIELDS } from '../../constants';

const toSnakeCase = (obj) => {
  if (!obj) {
    return {};
  }

  return mapKeys(obj, (value, key) => snakeCase(key));
};

export const mapUiFilterToApiParams = (uiFilter, apiParams) => {
  const result = toSnakeCase(apiParams);
  const mergeRules = {
    [FILTER_FIELDS.AMOUNT]: 'amount',
    [FILTER_FIELDS.DATE_OPTION_ID]: 'history_days',
    [FILTER_FIELDS.WALLET]: 'service_id',
    [FILTER_FIELDS.TYPE]: 'direction',
    [FILTER_FIELDS.STATUS]: 'status'
  };

  Object.entries(uiFilter).forEach(([key, value]) => {
    if (value === FILTER_ALL_VALUE) {
      return;
    }

    switch (key) {
      case FILTER_FIELDS.AMOUNT:
        result[mergeRules[key]] = value;
        break;
      case FILTER_FIELDS.DATE_OPTION_ID:
        result[mergeRules[key]] = parseInt(value, 10);
        break;
      case FILTER_FIELDS.TYPE:
        result[mergeRules[key]] = value === 'withdrawal' ? -1 : 1;
        break;
      case FILTER_FIELDS.WALLET:
        result[mergeRules[key]] = [Number(value)];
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
