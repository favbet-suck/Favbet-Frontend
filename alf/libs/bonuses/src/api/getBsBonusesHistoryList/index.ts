import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, validateScheme } from '@namespace/helpers';
import { BsBonusSchema } from '../../schemas';

const InnerDataSchema = z.object({
  campaigns: z.array(BsBonusSchema),
  totalCount: z.number()
});

const ResponseSchema = z.object({
  status: z.string(),
  data: InnerDataSchema,
  errorCode: z.string().optional(),
  message: z.string().optional()
});

type ResponseType = z.infer<typeof ResponseSchema>;
type InnerDataType = z.infer<typeof InnerDataSchema>;

export const getBsBonusesHistoryList = (): Promise<InnerDataType> =>
  get<ResponseType>(ENDPOINTS.PREWAGER.BS_BONUSES_HISTORY_LIST)
    .then((response) => camelizeKeys<ResponseType>(response))
    .then((response) => {
      const { data } = response;
      const { campaigns } = data;

      return {
        ...response,
        data: {
          ...data,
          campaigns: campaigns.map((campaign) => ({
            ...campaign,
            typeCheckingBonusType: 'bs' as const
          }))
        }
      };
    })
    .then((response) => {
      validateScheme(ResponseSchema, response, {
        name: 'getBsBonusesHistoryList'
      });
      const { data, status, errorCode } = response;

      if (status === 'success') {
        return data;
      }

      return Promise.reject(errorCode);
    })
    .catch((e) => {
      throw new Error(e);
    });
