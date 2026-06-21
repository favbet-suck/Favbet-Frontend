import { ENDPOINTS } from '@namespace/endpoints';
import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import {
  IGetFeedProviderResponse,
  PlatformType,
  UserSegmentsType
} from '../../../../types';

interface IGetFeedProviderParams {
  platform: PlatformType;
  lang: string;
  feedName: string;
  providerId: string;
  filter?: {
    limit?: number;
    offset?: number;
  };
  userSegments?: UserSegmentsType;
}

export const getFeedProvider = ({
  platform,
  lang,
  feedName,
  providerId,
  filter = {},
  userSegments
}: IGetFeedProviderParams): Promise<IGetFeedProviderResponse> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.FEED_PROVIDER, {
    plex: PLEX_API_PATH,
    platform,
    lang,
    feedName,
    providerId
  });

  return get(
    `${pathUrl}?${formatAsUriParameters({ ...(filter ?? {}), userSegments })}`
  );
};
