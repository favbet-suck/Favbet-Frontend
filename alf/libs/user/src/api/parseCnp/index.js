import { camelizeKeys } from 'humps';
import { asyncAttempt, standartPost } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';

export const parseCnp = async (value) => {
  const [, response] = await asyncAttempt(standartPost, apiRoutes.getParsePin, {
    type: 'cnp',
    value
  });

  if (response) {
    const parsedResponse = camelizeKeys(response);

    return parsedResponse.data;
  }

  return null;
};
