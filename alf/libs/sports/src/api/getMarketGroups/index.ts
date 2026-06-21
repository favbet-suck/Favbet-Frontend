import { camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type {
  ServiceId,
  SportId,
  UnparsedMarketGroup
} from '../../store/types';

type Response = RpcResponse<UnparsedMarketGroup[]>;

type GetMarketGroupsQueryParams = {
  lang: string;
  serviceId: ServiceId;
  sportId: SportId;
};

export const getMarketGroups = async ({
  lang,
  serviceId = 0,
  sportId
}: GetMarketGroupsQueryParams) => {
  const request = {
    by: {
      lang,
      service_id: serviceId,
      sport_id: sportId
    }
  };

  const response = await postRPC<Response>(
    'frontend/market_group/get',
    request
  );

  return camelizeKeys<Response>(response) as Response;
};
