import { camelizeKeys } from 'humps';
import { get } from '@namespace/helpers';
import { IApiResponse } from '../../../types';

interface IGetCMSProviderGamesParams {
  serviceId: string;
  limit?: number;
}

interface IPlatform {
  provider_game_id: string;
  enabled: boolean;
  has_demo: boolean;
  extra_data: Record<string, unknown>;
}

export interface ICMSProviderGame {
  game_id: number;
  provider_id: number;
  enabled: boolean;
  game_name: string;
  has_freespin: boolean;
  platform: {
    desktop: IPlatform;
    mobile: IPlatform;
    ios: IPlatform;
    android: IPlatform;
  };
  game_list: number[];
  extra_data: Record<string, unknown>;
}

interface IGetCMSProviderGamesResponseData {
  games: ICMSProviderGame[];
}

export const getCMSProviderGames = ({
  serviceId,
  limit = 300
}: IGetCMSProviderGamesParams) =>
  get<IApiResponse<IGetCMSProviderGamesResponseData>>(
    `/service/GM/api/providers/${serviceId}/games?limit=${limit}`
  ).then((response) =>
    camelizeKeys<IApiResponse<IGetCMSProviderGamesResponseData>>(response)
  );
