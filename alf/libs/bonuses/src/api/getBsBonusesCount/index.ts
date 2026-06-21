import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, validateScheme } from '@namespace/helpers';

const ResponseSchema = z.object({
  status: z.string(),
  data: z
    .object({
      countBonuses: z.number().optional()
    })
    .nullable()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getBsBonusesCount = () =>
  get<ResponseType>(ENDPOINTS.PREWAGER.BS_BONUSES_COUNT)
    .then((fullResponse) => {
      const { data } = fullResponse;
      validateScheme(ResponseSchema, fullResponse);

      return data?.countBonuses || 0;
    })
    .catch((e) => {
      console.error(e);

      return 0;
    });
