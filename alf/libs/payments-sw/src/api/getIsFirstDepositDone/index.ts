import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson, validateScheme } from '@namespace/helpers';

const GetIsFirstDepositDoneSchema = z.object({
  status: z.string(),
  data: z.string()
});

type GetIsFirstDepositDoneResponse = z.infer<
  typeof GetIsFirstDepositDoneSchema
>;

export const getIsFirstDepositDone = (userId: number) =>
  postAsJson<GetIsFirstDepositDoneResponse>(
    ENDPOINTS.PAYMENTS.GET_IS_FIRST_DEPOSIT_DONE,
    { user_id: userId }
  ).then((data) => {
    validateScheme(GetIsFirstDepositDoneSchema, data, {
      name: 'getIsFirstDepositDone'
    });

    return data?.data === 'true';
  });
