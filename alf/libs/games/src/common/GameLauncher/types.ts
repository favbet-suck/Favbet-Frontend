import { CasinoTypeUnion, GameModeUnion } from '../../types';

export interface IGameLauncherProps {
  playMode: GameModeUnion;
  className?: string;
  provider: string;
  gameId: string | number;
  lobbyUrl?: string;
  isService?: boolean;
  isFullScreenAllowed?: boolean;
  isWithRedirect?: boolean;
  scrolling?: string;
  classNames?: {
    loaderWrapper?: string;
    errorWrapper?: string;
  };
  onLauncherError?: (errorCode: string) => void;
  onLauncherSuccess?: () => void;
  casinoType?: CasinoTypeUnion;
  gameErrorProps?: {
    isShowButtonErrorPage: boolean;
  };
  isProviderIntegrationDisabled?: boolean;
}
