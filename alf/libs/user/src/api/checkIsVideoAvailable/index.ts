import { camelizeKeys } from 'humps';
import { asyncAttempt, postAsJson, validateScheme } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { responseSchema } from './schemas';
import {
  CheckIsVideoAvailableResponse,
  CheckIsVideoAvailableResponseError
} from './types';

export const checkIsVideoAvailable = async (userId = 0) => {
  const [error, response] = await asyncAttempt(
    postAsJson<
      CheckIsVideoAvailableResponse | CheckIsVideoAvailableResponseError
    >,
    {
      url: apiRoutes.checkVideo,
      body: {},
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': `${userId}`
      }
    }
  );

  if (error) {
    console.error(error);

    return error;
  }

  if (response) {
    validateScheme(responseSchema, response);

    return camelizeKeys(response.data);
  }

  return null;
};
