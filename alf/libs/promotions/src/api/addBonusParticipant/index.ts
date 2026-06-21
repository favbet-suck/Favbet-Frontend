import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';

const AddBonusParticipantResponseSchema = z.object({
  status: z.enum(['success', 'error']),
  data: z.object({
    bonus_instance_id: z.number().optional()
  }),
  error_code: z.string().optional(),
  message: z.string().optional()
});

type CamelizedAddBonusParticipantResponse = {
  status: 'success' | 'error';
  data: {
    bonusInstanceId?: number;
  };
  errorCode?: string;
  message?: string;
};

export const addBonusParticipant = (options: {
  bonusTemplateId: string;
  bonusSource: string;
}) =>
  post<CamelizedAddBonusParticipantResponse>(
    ENDPOINTS.BONUSES.ADD_PARTICIPANT,
    {
      bonus_template_id: Number(options.bonusTemplateId),
      bonus_source: options.bonusSource
    }
  ).then((response) => {
    validateScheme(AddBonusParticipantResponseSchema, response, {
      name: 'addBonusParticipant'
    });

    return camelizeKeys(response) as CamelizedAddBonusParticipantResponse;
  });
