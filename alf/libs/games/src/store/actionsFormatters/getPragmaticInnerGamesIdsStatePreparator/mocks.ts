import { initialGamesStoreStateMock } from '../../mocks';

export const getInnerGamesIdsMockData = [
  {
    gameId: 16167,
    providerId: 148,
    enabled: true,
    gameName: 'Immersive Roulette Deluxe',
    hasFreespin: false,
    platform: {
      desktop: {
        providerGameId: '292',
        enabled: true,
        hasDemo: false,
        extraData: {}
      },
      mobile: {
        providerGameId: '292',
        enabled: true,
        hasDemo: false,
        extraData: {}
      },
      ios: {
        providerGameId: '292',
        enabled: true,
        hasDemo: false,
        extraData: {}
      },
      android: {
        providerGameId: '292',
        enabled: true,
        hasDemo: false,
        extraData: {}
      }
    },
    gameList: [34, 2],
    extraData: {}
  },
  {
    gameId: 15823,
    providerId: 148,
    enabled: true,
    gameName: 'Fortune Roulette',
    hasFreespin: false,
    platform: {
      desktop: {
        providerGameId: '270',
        enabled: true,
        hasDemo: false,
        extraData: {}
      },
      mobile: {
        providerGameId: '270',
        enabled: true,
        hasDemo: false,
        extraData: {}
      },
      ios: {
        providerGameId: '270',
        enabled: true,
        hasDemo: false,
        extraData: {}
      },
      android: {
        providerGameId: '270',
        enabled: true,
        hasDemo: false,
        extraData: {}
      }
    },
    gameList: [2, 34],
    extraData: {}
  }
];

export const getPragmaticInnerGamesIdsStatePreparatorTest1Result = {
  ...initialGamesStoreStateMock,
  gamesLiveInfo: {
    isCmsPragmaticLiveDataLoaded: true,
    launchIdToGameLiveData: {
      '15823': {},
      '16167': {}
    },
    innerGameIdToLaunchId: {
      '270': 15823,
      '292': 16167
    }
  }
};
export const getPragmaticInnerGamesIdsStatePreparatorTest2Result = {
  ...initialGamesStoreStateMock,
  gamesLiveInfo: {
    isCmsPragmaticLiveDataLoaded: true,
    launchIdToGameLiveData: {},
    innerGameIdToLaunchId: {}
  }
};
