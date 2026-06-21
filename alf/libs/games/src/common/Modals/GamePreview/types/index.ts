import {
  CasinoTypeUnion,
  IGamesConfig,
  INormalizedGame,
  OnGameClick
} from '../../../../types';

export interface GameInfoWithControlsProps {
  game: INormalizedGame;
  handleClose: () => void;
  casinoType: CasinoTypeUnion;
  lobbyPageUrl: string;
  showTags: boolean;
  onGameLaunch?: OnGameClick;
}

export interface GamePreviewModalProps {
  casinoType: CasinoTypeUnion;
  lobbyPageUrl: string;
  config: IGamesConfig;
  onGameLaunch?: OnGameClick;
}

export interface UserGamesProps {
  casinoType: CasinoTypeUnion;
  config: IGamesConfig;
  feedName: string;
  game: INormalizedGame;
}

export interface GamesProps {
  config: IGamesConfig;
  casinoType: CasinoTypeUnion;
  games: INormalizedGame[];
}
