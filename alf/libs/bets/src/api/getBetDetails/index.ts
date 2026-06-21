import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { validateScheme } from '@namespace/helpers';

const getBetDetailsSchema = z.object({
  list: z.array(z.record(z.unknown())).default([])
});

type GetBetDetailsResponse = z.infer<typeof getBetDetailsSchema>;

type GetBetDetailsParams = {
  betId: number | string;
  isMultiSystem?: boolean;
  socketSend: (payload: {
    cmd: string;
    data: {
      card_id: number | string;
      filters: { details: boolean };
    };
  }) => Promise<{ data: GetBetDetailsResponse }>;
};

export const getBetDetails = ({
  betId,
  isMultiSystem = false,
  socketSend
}: GetBetDetailsParams) =>
  socketSend({
    cmd: 'bets_history/cardshistory_by_id',
    data: {
      card_id: betId,
      filters: {
        details: isMultiSystem
      }
    }
  })
    .then(({ data }) => camelizeKeys(data) as GetBetDetailsResponse)
    .then((response) => {
      validateScheme(getBetDetailsSchema, response, { name: 'getBetDetails' });

      return response;
    });
