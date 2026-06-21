import { CasinoTypeUnion } from '@namespace/games/src/types';

export type GamePlayConfig = {
  casinoType: CasinoTypeUnion;
  showBackgroundImage?: boolean;
  showBackgroundColor?: boolean;
  tournamentsURL?: string;
  promotionsURL?: string;
  showTournament?: boolean;
  tournamentFeedName?: string;
  tournamentId?: string;
};
