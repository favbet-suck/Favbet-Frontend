import { z } from 'zod';
import { post } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';

const JoinTournamentResponseSchema = z.object({
  status: z.enum(['success', 'error']),
  data: z.tuple([]),
  message: z.string().optional(),
  errorCode: z.string().optional()
});

type JoinTournamentResponse = z.infer<typeof JoinTournamentResponseSchema>;

export const joinTournament = (
  id: number | string
): Promise<JoinTournamentResponse> =>
  post<JoinTournamentResponse>(
    `/service/tournaments/tournaments/${id}/join`
  ).then((response) => {
    validateScheme(JoinTournamentResponseSchema, response, {
      name: 'joinTournament'
    });

    return response;
  });
