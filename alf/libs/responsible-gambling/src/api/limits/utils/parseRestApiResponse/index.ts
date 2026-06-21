import { decamelize } from 'humps';
import { invert, mapKeys, mapValues } from 'lodash-es';
import { LIMIT_TYPES, REST_API_LIMIT_TYPES } from '../../../../constants';
import { LIMIT_TYPE_VALUES, ParseRestApiResponseData } from '../../../../types';

type LimitTypeKeys = keyof typeof LIMIT_TYPES;
type ParseRestApiResponseReturn = { [key in LIMIT_TYPE_VALUES]: unknown };

export const parseRestApiResponse = (
  data: ParseRestApiResponseData
): ParseRestApiResponseReturn => {
  const withValidKeys = mapKeys(data, (_, key) => {
    const validKey = decamelize(key);
    const invertedTypes = invert(REST_API_LIMIT_TYPES);
    const type: LimitTypeKeys = invertedTypes[validKey] as LimitTypeKeys;
    const newValue = LIMIT_TYPES[type];

    return newValue;
  }) as ParseRestApiResponseReturn;

  const withValidValues = mapValues(withValidKeys, (value, key) =>
    key === 'timeLimit' ? [{ period: value }] : value
  ) as ParseRestApiResponseReturn;

  return withValidValues;
};
