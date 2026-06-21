import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl, validateScheme } from '@namespace/helpers';
import { BsBonusSchema } from '../../schemas';

const ResponseSchema = z.object({
  status: z.string(),
  data: z.object({
    campaign: BsBonusSchema
  }),
  errorCode: z.string().optional()
});

type ResponseType = z.infer<typeof ResponseSchema>;
type BsBonusType = z.infer<typeof BsBonusSchema>;

export const getBsBonusDetails = (bonusId: string) => {
  const pathUrl = pathToUrl(ENDPOINTS.PREWAGER.BS_BONUS_DETAILS, { bonusId });

  return get<ResponseType>(pathUrl)
    .then((response) => camelizeKeys<ResponseType>(response))
    .then((response) => {
      const { data } = response;
      const { campaign } = data || {};

      return {
        ...response,
        data: {
          ...data,
          campaign: {
            ...campaign,
            typeCheckingBonusType: 'bs'
          }
        }
      };
    })
    .then((response) => {
      const { data, status, errorCode } = response;
      const { campaign } = data || {};

      if (status === 'success' && campaign) {
        validateScheme(ResponseSchema, response, { name: 'getBsBonusDetails' });

        return campaign as BsBonusType;
      }

      return Promise.reject(errorCode);
    })
    .catch((e) => {
      throw new Error(e);
    });
};
