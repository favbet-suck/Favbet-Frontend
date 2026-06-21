import { LOBBY_GAMES_SECTION_COUNT } from '../../constants';
import { gamesPlaceholder } from '.';

describe('gamesPlaceholder', () => {
  it('should create an array of placeholder objects with the correct length', () => {
    expect(gamesPlaceholder.length).toBe(LOBBY_GAMES_SECTION_COUNT);
  });
  it('should create an array where each object has isPlaceholder set to true', () => {
    gamesPlaceholder.forEach((game) => {
      expect(game.isPlaceholder).toBe(true);
    });
  });
});
