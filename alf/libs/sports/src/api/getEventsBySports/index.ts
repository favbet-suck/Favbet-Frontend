import { camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import type { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type { ApiEvent } from '../../store/types';

// todo correct params type
type GetEventsBySportsParams = {
  params: Record<string, unknown>[];
};

type GetEventsBySportsResponse = RpcResponse<ApiEvent[][]>;

export const getEventsBySports = async ({
  params
}: GetEventsBySportsParams) => {
  const response = await postRPC('frontend/event/get_by_sport', params);

  return camelizeKeys(response) as GetEventsBySportsResponse;
};
