import { ENDPOINTS } from '@namespace/endpoints';
import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import {
  IGamePlexCategory,
  PlatformType,
  UserSegmentsType
} from '../../../../types';
import { ISingleProviderResponseBase } from '../../../../types/api';

interface IGetFeedGamesParams {
  platform: PlatformType;
  lang: string;
  feedName?: string;
  filter?: {
    offset?: number;
    limit?: number;
    launchId?: (number | string)[];
    id?: string[];
  };
  userSegments?: UserSegmentsType;
}

export const getFeedGames = ({
  platform,
  lang,
  feedName,
  userSegments,
  filter = {}
}: IGetFeedGamesParams): Promise<
  | { games: IGamePlexCategory[]; total: number }
  | {
      games: IGamePlexCategory[];
      providers: ISingleProviderResponseBase[];
    }
> => {
  const apiVersionToUse = feedName ? 'v2' : 'v1';

  const feedNameUrl = feedName ? `/gamesFeeds/${feedName}` : '';

  const pathUrl = pathToUrl(ENDPOINTS.PLEX.FEED_GAMES, {
    plex: PLEX_API_PATH,
    version: apiVersionToUse,
    platform,
    lang
  });

  const fullPath = `${pathUrl}${feedNameUrl}/games`;

  return get(
    `${fullPath}?${formatAsUriParameters({
      ...{
        ...filter,
        ...(filter.launchId
          ? { launchId: filter.launchId.filter((item) => item && item !== '0') }
          : {})
      },
      userSegments
    })}`
  );
};
