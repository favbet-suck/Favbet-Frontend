import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson, validateScheme } from '@namespace/helpers';

const ResponseSchema = z.object({
  data: z.tuple([]).nullable(),
  status: z.string()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const unselectBonusSystemBonus = ({ bonusId }: { bonusId: number }) =>
  postAsJson<ResponseType>(ENDPOINTS.PREWAGER.BS_UNSELECT_BONUS_SYSTEM_BONUS, {
    bonusId
  }).then((response) => {
    validateScheme(ResponseSchema, response, {
      name: 'unselectBonusSystemBonus'
    });

    return camelizeKeys<ResponseType>(response);
  });
