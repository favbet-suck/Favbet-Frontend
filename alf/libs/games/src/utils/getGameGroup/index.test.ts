import {
  GAME_GROUP,
  REC_BUY_BONUS,
  REC_INSTANT_GAMES,
  REC_ROULETTE_GAME,
  REC_TABLE_GAME,
  REC_VOLATILITY_HIGH,
  REC_VOLATILITY_LOW
} from '../../constants';
import { getGameGroup } from '.';

describe('getGameGroup', () => {
  it('returns SLOT_GAME when tagsIdt matches slot game tags', () => {
    const tagsIdt = [REC_VOLATILITY_HIGH];
    expect(getGameGroup(tagsIdt)).toBe(GAME_GROUP.SLOT_GAME);
  });
  it('returns INSTANT_GAME when tagsIdt matches instant game tags', () => {
    const tagsIdt = [REC_INSTANT_GAMES];
    expect(getGameGroup(tagsIdt)).toBe(GAME_GROUP.INSTANT_GAME);
  });
  it('returns TABLE_GAME when tagsIdt matches table game tags', () => {
    const tagsIdt = [REC_TABLE_GAME];
    expect(getGameGroup(tagsIdt)).toBe(GAME_GROUP.TABLE_GAME);
  });
  it('returns ROULETTE_GAME when tagsIdt matches roulette game tags', () => {
    const tagsIdt = [REC_ROULETTE_GAME];
    expect(getGameGroup(tagsIdt)).toBe(GAME_GROUP.ROULETTE_GAME);
  });
  it('returns "default" when tagsIdt does not match any game group', () => {
    const tagsIdt = ['unknownTag'];
    expect(getGameGroup(tagsIdt)).toBe('default');
  });
  it('returns SLOT_GAME when multiple tags match slot game tags', () => {
    const tagsIdt = [REC_VOLATILITY_HIGH, REC_BUY_BONUS];
    expect(getGameGroup(tagsIdt)).toBe(GAME_GROUP.SLOT_GAME);
  });
  it('returns correct game group when tagsIdt contains tags from multiple groups, matching first group', () => {
    const tagsIdt = [REC_VOLATILITY_LOW, REC_INSTANT_GAMES];
    expect(getGameGroup(tagsIdt)).toBe(GAME_GROUP.SLOT_GAME);
  });
});
