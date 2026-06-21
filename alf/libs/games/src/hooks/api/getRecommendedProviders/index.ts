import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { IApiResponse, ProviderListTypeUnion } from '../../../types';

export type GetRecommendedProvidersResponse = {
  provider_ids: number[];
};

export const getRecommendedProviders = (
  providerListType: ProviderListTypeUnion
) =>
  post<IApiResponse<GetRecommendedProvidersResponse>>(
    ENDPOINTS.CASINO.SUGGESTER_GAMES.RECOMMENDED_PROVIDERS,
    {
      provider_list: providerListType
    }
  );
