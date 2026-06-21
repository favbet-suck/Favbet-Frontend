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

interface IGetFeedCategoryParams {
  platform: PlatformType;
  lang: string;
  feedName: string;
  categoryId: string;
  filter?: {
    limit?: number;
    offset?: number;
  };
  userSegments?: UserSegmentsType;
}

export const getFeedCategory = ({
  platform,
  lang,
  feedName,
  categoryId,
  filter = {},
  userSegments
}: IGetFeedCategoryParams): Promise<IGetFeedCategoryResponse> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.FEED_CATEGORY, {
    plex: PLEX_API_PATH,
    platform,
    lang,
    feedName,
    categoryId
  });

  return get(
    `${pathUrl}?${formatAsUriParameters({ ...(filter ?? {}), userSegments })}`
  );
};
