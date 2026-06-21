import { IGetFeedProviderResponse } from '../../../types';
import { plexFeedInitialLoadState } from '../../constants';
import {
  normalizePlexMultiProviderResponse,
  normalizePlexProviders
} from '../../normalize';
import { GamesStorageType } from '../../types';

type PlexGetProvidersStatePreparator = (args: {
  state: GamesStorageType;
  data: IGetFeedProviderResponse[];
  feedName: string;
}) => GamesStorageType;

export const plexGetProvidersStatePreparator: PlexGetProvidersStatePreparator =
  ({ state, data, feedName }) => {
    const normalizedData = normalizePlexMultiProviderResponse(data);
    const normalizedPlexProviders = normalizePlexProviders(normalizedData);
    return {
      ...state,
      feeds: {
        ...state.feeds,
        [feedName]: {
          ...(state.feeds[feedName] ?? plexFeedInitialLoadState),
          isProvidersLoading: false,
          isProvidersLoaded: true,
          providersTotalGames: normalizedPlexProviders.providersTotalGames,
          providersIds: normalizedPlexProviders.providersIds
        }
      },
      providers: {
        ...state.providers,
        data: {
          ...state.providers.data,
          ...normalizedPlexProviders.providers
        },
        serviceIdToProviderId: {
          ...state.providers.serviceIdToProviderId,
          ...normalizedPlexProviders.serviceIdToProviderId
        }
      },
      games: {
        ...state.games,
        data: {
          ...state.games.data,
          ...normalizedPlexProviders.games
        },
        launchIdToGameId: {
          ...state.games.launchIdToGameId,
          ...normalizedPlexProviders.launchIdToGameId
        }
      }
    };
  };
