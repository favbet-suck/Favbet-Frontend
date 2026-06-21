import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, validateScheme } from '@namespace/helpers';
import { BsWagerBonusSchema } from '../../schemas';

const ResponseSchema = z.object({
  status: z.string(),
  errorCode: z.string().optional(),
  message: z.string().optional(),
  data: z.union([BsWagerBonusSchema, z.object({})])
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getBsActiveBonus = () =>
  get<ResponseType>(ENDPOINTS.PREWAGER.BS_ACTIVATE_BONUS).then((response) => {
    validateScheme(ResponseSchema, response, { name: 'getActiveCampaign' });

    return response;
  });
