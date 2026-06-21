import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import {
  asyncAttempt,
  post,
  postAsUriParameters,
  validateScheme
} from '@namespace/helpers';
import { NEW_BONUSES_FILTER } from '../../constants';
import apiRoutes from '../apiRoutes';

const ResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: z.record(z.number()).nullable()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getAccountingBonusesCount = async ({
  type,
  filter = NEW_BONUSES_FILTER
}: {
  type: string[];
  filter?: string;
}) => {
  const body = {
    type,
    filter
  };
  const isWithBraces = true;
  const [error, response] = await asyncAttempt(
    postAsUriParameters<ResponseType>,
    apiRoutes.crmAnyBonusCount,
    body,
    isWithBraces
  );

  if (error) {
    console.error(error);

    return {};
  }

  validateScheme(ResponseSchema, response, {
    name: 'crmAnyBonusCount'
  });

  return response.response;
};

const JackpotResponseSchema = z.object({
  status: z.string(),
  data: z
    .object({
      count: z.number()
    })
    .optional(),
  message: z.string().optional()
});

type JackpotResponseType = z.infer<typeof JackpotResponseSchema>;

export const getJackpotsBonusesCount = () =>
  post<JackpotResponseType>(ENDPOINTS.CASINO.JACKPOT.COUNT)
    .then((response) => {
      validateScheme(JackpotResponseSchema, response, {
        name: 'jackpotsCount'
      });

      return response?.data?.count || 0;
    })
    .catch((e) => {
      console.error(e);

      return 0;
    });
