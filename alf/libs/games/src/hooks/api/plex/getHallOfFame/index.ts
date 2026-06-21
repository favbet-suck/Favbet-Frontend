import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl, PLEX_API_PATH } from '@namespace/helpers';
import { IApiResponse, IHallOfFameResponse } from '../../../../types';

export const getHallOfFame = () => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.HALL_OF_FAME, {
    plex: PLEX_API_PATH
  });

  return get<IApiResponse<IHallOfFameResponse>>(pathUrl).then((response) =>
    camelizeKeys<IApiResponse<IHallOfFameResponse>>(response)
  );
};
