import { z } from 'zod';
import { postAsUriParameters } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';

const JoinBonusResponseSchema = z.object({
  status: z.enum(['success', 'error']),
  data: z.array(z.unknown())
});

type JoinBonusResponse = z.infer<typeof JoinBonusResponseSchema>;

export const joinBonus = (
  templateId: number | string
): Promise<JoinBonusResponse> =>
  postAsUriParameters<JoinBonusResponse>(
    `/service/node-bonuses/v1/potential-participant/add`,
    {
      template_id: templateId
    }
  ).then((response) => {
    validateScheme(JoinBonusResponseSchema, response, {
      name: 'joinBonus'
    });

    return response;
  });
