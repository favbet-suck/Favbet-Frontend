import {
  bookOfDeadGameNormalized,
  bookOfSantaGameNormalized,
  initialGamesStoreStateMock,
  sunOfEgypt3GameNormalized,
  sweetBonanzaGameNormalized
} from '../../mocks';

export const plexSetGamesStateFormatterGamesArgMock1 = {
  [bookOfDeadGameNormalized.gameId]: bookOfDeadGameNormalized,
  [bookOfSantaGameNormalized.gameId]: bookOfSantaGameNormalized,
  [sweetBonanzaGameNormalized.gameId]: sweetBonanzaGameNormalized
};
export const plexSetGamesStateFormatterGamesArgMock2 = {
  [sunOfEgypt3GameNormalized.gameId]: sunOfEgypt3GameNormalized
};

export const plexSetGamesStateFormatterLaunchIdToGameIdArgMock1 = {
  [bookOfDeadGameNormalized.launchGameId]: bookOfDeadGameNormalized.gameId,
  [bookOfSantaGameNormalized.launchGameId]: bookOfSantaGameNormalized.gameId,
  [sweetBonanzaGameNormalized.launchGameId]: sweetBonanzaGameNormalized.gameId
};
export const plexSetGamesStateFormatterLaunchIdToGameIdArgMock2 = {
  [sunOfEgypt3GameNormalized.launchGameId]: sunOfEgypt3GameNormalized.gameId
};

export const plexSetGamesStateFormatterTest1Result = {
  ...initialGamesStoreStateMock,
  games: {
    data: plexSetGamesStateFormatterGamesArgMock1,
    launchIdToGameId: plexSetGamesStateFormatterLaunchIdToGameIdArgMock1
  }
};
export const plexSetGamesStateFormatterTest2Result = {
  ...initialGamesStoreStateMock,
  games: {
    data: {
      ...plexSetGamesStateFormatterGamesArgMock1,
      ...plexSetGamesStateFormatterGamesArgMock2
    },
    launchIdToGameId: {
      ...plexSetGamesStateFormatterLaunchIdToGameIdArgMock1,
      ...plexSetGamesStateFormatterLaunchIdToGameIdArgMock2
    }
  }
};
