import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const getCasinoGameRoundsSchema = z.object({
  items: z.array(z.record(z.unknown())).default([]),
  meta: z
    .object({
      pageCount: z.number().optional(),
      pageNumber: z.number().optional()
    })
    .optional()
});

type CasinoGameRoundsParams = {
  startDate?: string | number | null;
  endDate?: string | number | null;
  gameId?: string | number | null;
  categoryId?: string | number | null;
  page?: number;
  limit?: number;
} & Record<string, unknown>;

type CasinoGameRoundsResponse = z.infer<typeof getCasinoGameRoundsSchema>;

export const getCasinoGameRounds = ({
  startDate,
  endDate,
  gameId,
  categoryId,
  page = 1,
  limit = 20,
  ...rest
}: CasinoGameRoundsParams) => {
  const params = {
    internal_game_id: gameId,
    created_to: endDate,
    page_size: limit,
    page_number: page,
    created_from: startDate,
    category_id: categoryId,
    ...rest
  };

  return post<{ data: CasinoGameRoundsResponse }>(
    `/service/transaction-history/transaction-history/v3/reports/get-game-rounds-by-date`,
    params
  )
    .then(({ data }) => camelizeKeys(data) as CasinoGameRoundsResponse)
    .then((response) => {
      validateScheme(getCasinoGameRoundsSchema, response, {
        name: 'getCasinoGameRounds'
      });

      return response;
    });
};
