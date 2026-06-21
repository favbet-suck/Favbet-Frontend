import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';
import { CrmWagerBonusSchema } from '../../schemas';

const ResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: z.array(CrmWagerBonusSchema).default([])
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getCrmWagerBonuses = () =>
  post<ResponseType>(ENDPOINTS.PREWAGER.CRM_WAGER_BONUSES)
    .then((response) => {
      if (response.errorText === 'Success') {
        validateScheme(ResponseSchema, response, { name: 'crmBonusWagering' });

        return response;
      }

      return {
        response: []
      };
    })
    .catch(() => {
      console.error();

      return {
        response: []
      };
    });
