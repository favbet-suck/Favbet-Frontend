import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';

interface FavoriteGame {
  id: string;
  order_by: number;
}

type FavoriteGamesDataType = Record<string, FavoriteGame[]>;

interface FavoriteParams {
  entityName: string;
  id: string;
}

export const getFavoriteGames = (
  entityName: string
): Promise<IApiResponse<FavoriteGamesDataType>> => {
  return post(ENDPOINTS.CASINO.FAVORITES_GET, {
    entities: [entityName]
  });
};

export const addGameToFavorites = ({
  entityName,
  id
}: FavoriteParams): Promise<IApiResponse<null>> => {
  return post(ENDPOINTS.CASINO.FAVORITES_SAVE, {
    [entityName]: [{ id }]
  });
};

export const removeGameFromFavorites = ({
  entityName,
  id
}: FavoriteParams): Promise<IApiResponse<FavoriteGamesDataType>> => {
  return post(ENDPOINTS.CASINO.FAVORITES_DELETE, {
    [entityName]: [{ id }]
  });
};
