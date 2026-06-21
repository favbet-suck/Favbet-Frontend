import { z } from 'zod';
import { post } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';
import { LeaderboardSubscribeResponseSchema } from './schemas';

type LeaderboardSubscribeResponse = z.infer<
  typeof LeaderboardSubscribeResponseSchema
>;

export const leaderboardSubscribe = (
  id: number | string
): Promise<LeaderboardSubscribeResponse> =>
  post<LeaderboardSubscribeResponse>(
    `/service/tournaments/tournaments/${id}/leaderboard/subscribe`
  ).then((response) => {
    validateScheme(LeaderboardSubscribeResponseSchema, response, {
      name: 'leaderboardSubscribe'
    });

    return response;
  });
