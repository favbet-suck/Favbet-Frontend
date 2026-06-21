import { LOBBY_GAMES_SECTION_COUNT } from '../../constants';
import type { IGameWithPlaceholder } from '../../types';

const createPlaceholderGame = (idx: number): IGameWithPlaceholder => ({
  isPlaceholder: true,
  availableOn: [],
  enabled: false,
  gameCode: `placeholder-${idx}`,
  gameId: `placeholder-${idx}`,
  gameName: '',
  gameTypes: [],
  group: '',
  hasDemoSupport: false,
  launchGameId: idx,
  image: '',
  labels: [],
  name: '',
  provider: '',
  providerId: '',
  providerName: '',
  tags: [],
  gamesImages: { standardImage: '' }
});

export const gamesPlaceholder: IGameWithPlaceholder[] = Array.from(
  { length: LOBBY_GAMES_SECTION_COUNT },
  (_, i) => createPlaceholderGame(i)
);

export const gamesPlaceholderDoubled: IGameWithPlaceholder[] = Array.from(
  { length: 2 * LOBBY_GAMES_SECTION_COUNT },
  (_, i) => createPlaceholderGame(i)
);
