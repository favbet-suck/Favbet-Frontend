import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';
import { responseSchema } from './schemas';
import { GetReferencesResponse, GetReferencesResponseContent } from './types';

export const getReferences = async (lang = '') => {
  const data = await post<GetReferencesResponse>(
    ENDPOINTS.USER.SAVE_FORM_DATA,
    {
      lang
    }
  );

  validateScheme(responseSchema, data);

  return camelizeKeys<GetReferencesResponseContent>(data.response);
};
