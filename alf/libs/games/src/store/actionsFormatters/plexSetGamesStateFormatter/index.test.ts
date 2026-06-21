import { initialGamesStoreStateMock } from '../../mocks';
import {
  plexSetGamesStateFormatterGamesArgMock1,
  plexSetGamesStateFormatterGamesArgMock2,
  plexSetGamesStateFormatterLaunchIdToGameIdArgMock1,
  plexSetGamesStateFormatterLaunchIdToGameIdArgMock2,
  plexSetGamesStateFormatterTest1Result,
  plexSetGamesStateFormatterTest2Result
} from './mocks';
import { plexSetGamesStateFormatter } from '.';

describe('plexSetGamesStateFormatter', () => {
  it(`test1 - should update games with provided data`, () => {
    const result = plexSetGamesStateFormatter({
      games: plexSetGamesStateFormatterGamesArgMock1,
      launchIdToGameId: plexSetGamesStateFormatterLaunchIdToGameIdArgMock1,
      state: initialGamesStoreStateMock
    });

    expect(result).toMatchObject(plexSetGamesStateFormatterTest1Result);
  });
  it(`test2 - should update filled games with new provided data`, () => {
    const result = plexSetGamesStateFormatter({
      games: plexSetGamesStateFormatterGamesArgMock2,
      launchIdToGameId: plexSetGamesStateFormatterLaunchIdToGameIdArgMock2,
      state: plexSetGamesStateFormatterTest1Result
    });

    expect(result).toMatchObject(plexSetGamesStateFormatterTest2Result);
  });
});
