import { ENDPOINTS } from '@namespace/endpoints';
import { formatAsUriParameters, get } from '@namespace/helpers';
import { IGame, PlatformType, UserSegmentsType } from '../../../types';

interface IGetGamesListParams {
  userSegments?: UserSegmentsType;
  platform: PlatformType;
  gamesIds: (number | string)[];
}

export const getGamesList = ({
  userSegments,
  platform,
  gamesIds
}: IGetGamesListParams): Promise<IGame[]> =>
  get(
    `${ENDPOINTS.CMS.GAMES_LIST}?${formatAsUriParameters(
      {
        games: gamesIds,
        userSegments,
        platform
      },
      true
    )}`
  );
