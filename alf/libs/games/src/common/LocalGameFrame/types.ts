import { CasinoTypeUnion, GameModeUnion, INormalizedGame } from '../../types';

export interface ILocalGameFrameProps {
  mode?: GameModeUnion;
  fullScreenProviders?: string[];
  game: INormalizedGame;
  showInhouseJackpot: boolean;
  gameOverlayComponent?: React.ReactNode;
  lobbyPageUrl: string;
  isFullscreen?: boolean;
  casinoType?: CasinoTypeUnion;
}
