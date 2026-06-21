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

interface IGetFeedProvidersParams {
  platform: PlatformType;
  lang: string;
  feedName: string;
  filter?: {
    limit?: number;
    offset?: number;
  };
  userSegments?: UserSegmentsType;
}

export const getFeedProviders = ({
  platform,
  lang,
  feedName,
  userSegments,
  filter = {}
}: IGetFeedProvidersParams): Promise<IGetFeedProviderResponse[]> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.FEED_PROVIDERS, {
    plex: PLEX_API_PATH,
    platform,
    lang,
    feedName
  });

  return get(
    `${pathUrl}?${formatAsUriParameters({ ...(filter ?? {}), userSegments })}`
  );
};
