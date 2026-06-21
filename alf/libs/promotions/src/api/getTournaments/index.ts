import { z } from 'zod';
import { formatAsUriParameters, get } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';
import { GetTournamentsResponseSchema } from './schemas';

type GetTournamentsResponse = z.infer<typeof GetTournamentsResponseSchema>;

export const getTournaments = (
  ids: (string | number)[]
): Promise<GetTournamentsResponse> =>
  get<GetTournamentsResponse>(
    `/service/tournaments/tournaments?${formatAsUriParameters({ ids }, true)}`
  ).then((response) => {
    validateScheme(GetTournamentsResponseSchema, response, {
      name: 'getTournaments'
    });

    return response;
  });
