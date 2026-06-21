import { camelize } from 'humps';
import { MAIN_TYPES, ParseRestApiResponseData } from '../../../../types';
import {
  BodyTypesByMainTypes,
  ResponseTypesByMainTypes,
  setLimits
} from '../../setLimits';
import { parseRestApiResponse } from '../parseRestApiResponse';

export const mutateLimit = async (type: MAIN_TYPES, payload: object) => {
  const bodyType = BodyTypesByMainTypes[type];
  const response = (await setLimits([
    {
      ...payload,
      type: bodyType
    }
  ])) as { data: Record<string, unknown> };

  const responseType = camelize(ResponseTypesByMainTypes[type]);
  const toValidResponse = {
    [responseType]: response.data[responseType]
  } as ParseRestApiResponseData;

  const validResponse = parseRestApiResponse(toValidResponse);

  return validResponse[type];
};
