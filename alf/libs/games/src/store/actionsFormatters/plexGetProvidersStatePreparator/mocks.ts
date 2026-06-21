import { IGetFeedProviderResponse } from '../../../types';
import {
  initialGamesStoreStateMock,
  sunOfEgypt3GameBase,
  sunOfEgypt3GameNormalized,
  sweetBonanzaGameBase,
  sweetBonanzaGameNormalized
} from '../../mocks';

const THREE_OAKS_PROVIDER_RESPONSE_GENERAL_DATA = {
  id: '3-oaks',
  serviceId: 122,
  name: '3 Oaks',
  logo: '/minio/games-providers/images/non-color/3-oaks.png',
  logoColored: '/minio/games-providers/images/color/3-oaks.png',
  tag: 'hot'
};
const THREE_OAKS_PROVIDER_ADDITIONAL_NORMALIZED_FIELDS_DATA = {
  providerId: '3-oaks',
  providerName: '3 Oaks',
  providerLogo: '/minio/games-providers/images/non-color/3-oaks.png',
  providerColoredLogo: '/minio/games-providers/images/color/3-oaks.png',
  serviceId: '122'
};

const PRAGMATIC_PLAY_PROVIDER_RESPONSE_GENERAL_DATA = {
  id: 'pragmatic-play',
  serviceId: 147,
  name: 'Pragmatic Play',
  logo: '/minio/games-providers/images/non-color/pragmatic-play.png',
  logoColored: '/minio/games-providers/images/color/pragmatic-play.png',
  tag: 'hot'
};
const PRAGMATIC_PLAY_PROVIDER_ADDITIONAL_NORMALIZED_FIELDS_DATA = {
  providerId: 'pragmatic-play',
  providerName: 'Pragmatic Play',
  providerLogo: '/minio/games-providers/images/non-color/pragmatic-play.png',
  providerColoredLogo: '/minio/games-providers/images/color/pragmatic-play.png',
  serviceId: '147'
};

export const getFeedProvidersMockData: IGetFeedProviderResponse[] = [
  {
    ...THREE_OAKS_PROVIDER_RESPONSE_GENERAL_DATA,
    games: [sunOfEgypt3GameBase],
    total: 103
  },
  {
    ...PRAGMATIC_PLAY_PROVIDER_RESPONSE_GENERAL_DATA,
    games: [sweetBonanzaGameBase],
    total: 473
  }
];

const storageGamesObjectPrepared = {
  data: {
    'sun-of-egypt-3': sunOfEgypt3GameNormalized,
    'sweet-bonanza': sweetBonanzaGameNormalized
  },
  launchIdToGameId: {
    '4589': 'sweet-bonanza',
    '939': 'sun-of-egypt-3'
  }
};

const storageProvidersObjPrepared = {
  data: {
    '3-oaks': {
      ...THREE_OAKS_PROVIDER_RESPONSE_GENERAL_DATA,
      ...THREE_OAKS_PROVIDER_ADDITIONAL_NORMALIZED_FIELDS_DATA
    },
    'pragmatic-play': {
      ...PRAGMATIC_PLAY_PROVIDER_RESPONSE_GENERAL_DATA,
      ...PRAGMATIC_PLAY_PROVIDER_ADDITIONAL_NORMALIZED_FIELDS_DATA
    }
  },
  serviceIdToProviderId: {
    '147': 'pragmatic-play',
    '122': '3-oaks'
  }
};

export const plexGetProvidersStatePreparatorTest1Result = {
  ...initialGamesStoreStateMock,
  games: storageGamesObjectPrepared,
  providers: storageProvidersObjPrepared
};

export const plexGetProvidersStatePreparatorTest2Result = {
  ...initialGamesStoreStateMock,
  games: storageGamesObjectPrepared,
  providers: storageProvidersObjPrepared
};
