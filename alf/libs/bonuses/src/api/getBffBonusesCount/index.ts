import { isEmpty } from 'lodash-es';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';
import { BonusTypesKeys } from '../../types';

const ResponseSchema = z.object({
  status: z.string(),
  data: z
    .object({
      total_count: z.number().optional()
    })
    .nullable()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getBffBonusesCount = ({
  bonusSourceType
}: {
  bonusSourceType?: BonusTypesKeys[];
} = {}) =>
  post<ResponseType>('/service/bff/v1/bonuses/count/get', {
    ...(!isEmpty(bonusSourceType) && { bonus_source_type: bonusSourceType })
  }).then((fullResponse) => {
    validateScheme(ResponseSchema, fullResponse, {
      name: 'getBffBonusesCount'
    });
    const { data } = fullResponse;

    if (data) {
      const { total_count: totalCount } = data;

      return totalCount || 0;
    }

    return 0;
  });
