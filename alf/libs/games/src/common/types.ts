import {
  CasinoTypeUnion,
  GameTagsType,
  IGameWithPlaceholder,
  INormalizedGame,
  OnGameClick
} from '../types';
import { ILiveRtpInfo } from './Game/types';

export type AdditionalLogActionAttributesType = Record<
  string,
  string | undefined
>;

export interface IGameProps {
  game: INormalizedGame;
  className?: string;
  casinoType?: CasinoTypeUnion;
  isDesktop?: boolean;
  showTags?: boolean;
  gameTags?: GameTagsType;
  showGameNames?: boolean;
  onGameClick?: OnGameClick;
  index: string | number;
  isWideGame?: boolean;
  style?: React.CSSProperties;
  isLaunchOnTap?: boolean;
  link?: string;
  isLoggedInUser?: boolean;
  excludedBonusGamesList?: number[] | null;
  liveRtpInfo?: ILiveRtpInfo;
  showAnimation?: boolean;
  sectionName?: string;
  categoryName?: string;
  gameWrapperClassName?: string;
  turnOffJackpotTickers?: boolean;
  additionalLogActionAttributes?: AdditionalLogActionAttributesType;
  dontShowGameNameForced?: boolean;
  dontShowGameLiveData?: boolean;
  isGameCardMinimised?: boolean;
  serviceUrl?: string;
  onTapGameClick?: (game: INormalizedGame) => void;
  areGamesControlsHidden?: boolean;
  /** modify existing browser history entry or add new one when clicking on game */
  shouldModifyBrowserHistoryEntry?: boolean;
}

export interface IGameWrapperProps extends IGameProps {
  getGameUrl?: (game: INormalizedGame) => string;
  game: IGameWithPlaceholder;
  index: number;
  gameBackTo?: string;
}
