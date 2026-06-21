import { camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import type { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type { GetCategoriesArgs, UnparsedCategory } from '../types';

export const getCategories = async ({
  lang,
  serviceId = 0,
  sportIds = [],
  tzDiff,
  date,
  timeRange,
  startDate,
  endDate
}: GetCategoriesArgs): Promise<UnparsedCategory[]> => {
  const request = {
    by: {
      lang,
      service_id: serviceId,
      event_count: 'category_id',
      sport_id: {
        $in: sportIds
      },
      tz_diff: tzDiff,
      date,
      time_range: timeRange,
      start_dt: startDate,
      end_dt: endDate
    }
  };

  const results = await postRPC<RpcResponse<UnparsedCategory[]>>(
    'frontend/category/get',
    request
  ).then(
    ({ result }) =>
      camelizeKeys<UnparsedCategory[]>(result) as UnparsedCategory[]
  );

  return results;
};
