import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { getDateOptionIdDates } from '@namespace/common';
import { post, validateScheme } from '@namespace/helpers';
import { DATE_FORMATS_TYPES } from '@namespace/i18n';
import { casinoRoundsSchema } from './schemas';

type DateTimeLike = {
  toFormat: (format: string) => string;
};

type GetCasinoRoundsParams = {
  dateOptionId?: string;
  startDate?: DateTimeLike | null;
  endDate?: DateTimeLike | null;
  gameId?: number | string | null;
  serviceId?: number | string | null;
  categoryId?: number | string | null;
  page?: number;
  limit?: number;
} & Record<string, unknown>;

type CasinoRoundsResponse = z.infer<typeof casinoRoundsSchema>;

export const getCasinoRounds = ({
  dateOptionId,
  startDate: startDateProp,
  endDate: endDateProp,
  gameId,
  serviceId,
  categoryId,
  page = 1,
  limit = 10,
  ...rest
}: GetCasinoRoundsParams) => {
  const { startDate, endDate } = getDateOptionIdDates(dateOptionId, {
    startDateProp,
    endDateProp
  });
  const params = {
    ...(gameId && gameId !== 'all' && { internal_game_id: gameId }),
    ...(serviceId && serviceId !== 'all' && { provider_id: serviceId }),
    created_to: endDate.toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
    page_size: limit,
    page_number: page,
    created_from: startDate.toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
    category_id: categoryId,
    ...rest
  };

  return post<{ data: CasinoRoundsResponse }>(
    `/service/transaction-history/transaction-history/v3/reports/get-games-by-date`,
    params
  )
    .then(({ data }) => camelizeKeys(data) as CasinoRoundsResponse)
    .then((response) => {
      validateScheme(casinoRoundsSchema, response, {
        name: 'getCasinoRounds'
      });

      return response;
    });
};
