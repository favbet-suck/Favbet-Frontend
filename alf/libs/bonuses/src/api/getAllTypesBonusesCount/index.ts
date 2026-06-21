import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const ResponseSchema = z.object({
  status: z.string(),
  data: z
    .object({
      total_count: z.number().optional()
    })
    .nullable()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getAllTypesBonusesCount = () =>
  post<ResponseType>('/service/bff/v1/bonuses/count/get').then(
    (fullResponse) => {
      validateScheme(ResponseSchema, fullResponse, {
        name: 'getAllTypesBonusesCount'
      });
      const { data } = fullResponse;

      if (data) {
        const { total_count: totalCount } = data;

        return totalCount || 0;
      }

      return 0;
    }
  );
