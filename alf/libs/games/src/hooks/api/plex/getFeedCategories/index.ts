import { ENDPOINTS } from '@namespace/endpoints';
import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import {
  IGetFeedCategoryResponse,
  PlatformType,
  UserSegmentsType
} from '../../../../types';

interface IGetFeedCategoriesParams {
  platform: PlatformType;
  lang: string;
  feedName: string;
  filter?: {
    limit?: number;
    offset?: number;
  };
  userSegments?: UserSegmentsType;
}

export const getFeedCategories = ({
  platform,
  lang,
  feedName,
  filter = {},
  userSegments
}: IGetFeedCategoriesParams): Promise<IGetFeedCategoryResponse[]> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.FEED_CATEGORIES, {
    plex: PLEX_API_PATH,
    platform,
    lang,
    feedName
  });

  return get(
    `${pathUrl}?${formatAsUriParameters({ ...(filter ?? {}), userSegments })}`
  );
};
