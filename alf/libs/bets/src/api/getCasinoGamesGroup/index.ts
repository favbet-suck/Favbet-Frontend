import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { getDateOptionIdDates } from '@namespace/common';
import { post, validateScheme } from '@namespace/helpers';
import { DATE_FORMATS_TYPES } from '@namespace/i18n';

type DateTimeLike = {
  toFormat: (format: string) => string;
};

type GetCasinoGameIdsParams = {
  dateOptionId?: string;
  startDate?: DateTimeLike | null;
  endDate?: DateTimeLike | null;
  categoryId?: number | string | null;
} & Record<string, unknown>;

const providerWithGamesSchema = z.object({
  items: z
    .array(
      z.object({
        providerId: z.coerce.number(), // transform possible string providerId to number
        internalGameIds: z.array(z.coerce.number())
      })
    )
    .default([])
});

type ProviderWithGames = z.infer<typeof providerWithGamesSchema>;

export const getCasinoGameIds = async ({
  dateOptionId,
  startDate: startDateProp,
  endDate: endDateProp,
  categoryId,
  ...rest
}: GetCasinoGameIdsParams) => {
  const { startDate, endDate } = getDateOptionIdDates(dateOptionId, {
    startDateProp,
    endDateProp
  });
  const params = {
    ...(startDate && {
      created_from: startDate.toFormat(DATE_FORMATS_TYPES.API_WITH_TIME)
    }),
    ...(endDate && {
      created_to: endDate.toFormat(DATE_FORMATS_TYPES.API_WITH_TIME)
    }),
    category_id: categoryId,
    ...rest
  };

  const providerWithGames = await post<{ data: ProviderWithGames }>(
    '/service/transaction-history/transaction-history/v3/reports/get-played-games',
    params
  )
    .then(({ data }) => camelizeKeys(data) as ProviderWithGames)
    .then((response) => {
      validateScheme(providerWithGamesSchema, response, {
        name: 'getCasinoGameIds'
      });

      return response;
    });

  return providerWithGames.items.reduce<number[]>((acc, item) => {
    acc.push(...item.internalGameIds);
    return acc;
  }, []);
};
