import { decamelize } from 'humps';
import { LIMIT_TYPES, REST_API_LIMIT_TYPES } from '../../../../constants';
import {
  ParseRestApiResponseData,
  REST_LIMIT_RESPONSE_KEYS
} from '../../../../types';
import { parseRestApiResponse } from '.';

describe('libs/responsible-gambling/api/limits/utils/parseRestApiResponse', () => {
  const LIMIT_TYPE = 'BET_LIMIT';
  const responseLimitType = decamelize(
    REST_API_LIMIT_TYPES[LIMIT_TYPE]
  ) as REST_LIMIT_RESPONSE_KEYS;

  it('should return valid result', () => {
    const apiResponse = {
      [responseLimitType]: { amount: 50 }
    } as ParseRestApiResponseData;
    const result = parseRestApiResponse(apiResponse);
    const expected = {
      [LIMIT_TYPES[LIMIT_TYPE]]: { amount: 50 }
    };

    expect(result).toEqual(expected);
  });
});
