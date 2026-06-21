import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms, validateScheme } from '@namespace/helpers';
import { BonusStatesSchema } from '../../schemas';

const { CSR } = ENDPOINTS.CMS.BONUS_TEMPLATE;

const ResponseSchema = z.array(
  z
    .object({
      bonusStatesDescriptions: z.array(BonusStatesSchema)
    })
    .passthrough()
);

type ResponseType = z.infer<typeof ResponseSchema>;

export const getBonusTmplCms = (contentTemplateId: string) => {
  return getResourceFromCms<ResponseType>(
    `${CSR}?bonusTemplateIds[]=${contentTemplateId}`
  ).then((response) => {
    validateScheme(ResponseSchema, response, { name: 'bonusTmplCms' });

    return response;
  });
};
