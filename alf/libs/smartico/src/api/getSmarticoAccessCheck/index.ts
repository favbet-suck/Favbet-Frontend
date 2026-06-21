import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const getSmarticoAccessCheckShema = z.object({
  status: z.string(),
  errorCode: z.string().optional()
});

export const getSmarticoAccessCheck = () =>
  post('/service/smartico/v1/players/check', {})
    .then((response) => {
      validateScheme(getSmarticoAccessCheckShema, camelizeKeys(response), {
        name: 'getSmarticoAccessCheck'
      });

      return camelizeKeys(response);
    })
    .catch((error) => error);
