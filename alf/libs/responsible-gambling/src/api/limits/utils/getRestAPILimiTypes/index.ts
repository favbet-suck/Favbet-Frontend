import { invertObjectSafely } from '@namespace/helpers';
import { LIMIT_TYPES, REST_API_LIMIT_TYPES } from '../../../../constants';
import { LIMIT_TYPE_VALUES, REST_LIMIT_TYPE_VALUES } from '../../../../types';

const invertedLimitTypes = invertObjectSafely(LIMIT_TYPES);

export const getRestAPILimiTypes = (
  value: LIMIT_TYPE_VALUES
): REST_LIMIT_TYPE_VALUES => {
  const limitTypeName = invertedLimitTypes[
    value
  ] as keyof typeof REST_API_LIMIT_TYPES;

  const restAPIType = REST_API_LIMIT_TYPES[limitTypeName];

  return restAPIType;
};
