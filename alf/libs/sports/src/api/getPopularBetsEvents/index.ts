import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl } from '@namespace/helpers';
import { SportId } from '../../store/types';
import { Sport } from '../../store/types/sport';

type Response = {
  sports: Sport[];
};

type GetPopularBetsEventsParams = {
  sportId: SportId;
  lang: string;
};

export const getPopularBetsEvents = async ({
  sportId,
  lang
}: GetPopularBetsEventsParams) => {
  const pathUrl = pathToUrl(ENDPOINTS.SPORTS.LINEOUT.POPULAR_BETS, {
    lang,
    sportId
  });
  const response = await get<Response>(pathUrl);

  return camelizeKeys<Response>(response);
};
