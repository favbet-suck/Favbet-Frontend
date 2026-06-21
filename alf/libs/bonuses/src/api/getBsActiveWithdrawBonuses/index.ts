import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { formatAsUriParameters, get, validateScheme } from '@namespace/helpers';
import { BsDepositWithdrawBonusSchema } from '../../schemas';

const ResponseSchema = z.object({
  data: z
    .object({
      campaigns: z.array(BsDepositWithdrawBonusSchema),
      totalCount: z.number()
    })
    .nullable(),
  status: z.string()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getBsActiveWithdrawBonuses = (params?: { currency: string }) => {
  let queryParams;

  if (params) {
    queryParams = formatAsUriParameters(params);
  }

  return get<ResponseType>(
    `${ENDPOINTS.PREWAGER.BS_ACTIVE_WITHDRAW_BONUSES}${
      queryParams ? `?${queryParams}` : ''
    }`
  )
    .then((data) => camelizeKeys<ResponseType>(data))
    .then((response) => {
      const { status, data } = response;

      if (status === 'success' && data) {
        validateScheme(ResponseSchema, response, {
          name: 'getBsActiveWithdrawBonuses'
        });

        return data;
      }

      return {
        campaigns: []
      };
    });
};
