import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { asyncAttempt, standartPost } from '@namespace/helpers';

type ParseCnpResponseData = {
  blockCode: string;
  mainAccountEmail?: string;
};

type ParseCnpResponse = {
  data?: ParseCnpResponseData;
};

export const parseCnp = async (
  value: string
): Promise<ParseCnpResponseData | null> => {
  const [error, response] = await asyncAttempt(
    standartPost,
    ENDPOINTS.USER.GET_PIN,
    {
      type: 'cnp',
      value
    }
  );

  if (error) {
    throw error;
  }

  if (response) {
    const parsedResponse = camelizeKeys(response) as ParseCnpResponse;

    return parsedResponse.data ?? null;
  }

  return null;
};
