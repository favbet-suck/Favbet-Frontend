import { WIDGET_TYPES } from '@namespace/games/src/constants';
import {
  CasinoTypeUnion,
  GameTagsType,
  IGameWithPlaceholder,
  OnGameClick
} from '@namespace/games/src/types';

export type ILiveRtpInfo = {
  rtp: string;
  arrowUp?: boolean;
};

export interface IGameProps {
  game: IGameWithPlaceholder;
  className?: string;
  casinoType?: CasinoTypeUnion;
  isDesktop?: boolean;
  showTags?: boolean;
  gameTags?: GameTagsType;
  showGameNames?: boolean;
  onGameClick?: OnGameClick;
  index?: string | number;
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
  isNonInteractive?: boolean;
  isRenderDefaultImgTag?: boolean;
  isShowJackpotTicker?: boolean;
  isImageDraggable?: boolean;
  widgetType?: (typeof WIDGET_TYPES)[keyof typeof WIDGET_TYPES];
  isPlaceholderNameVisible?: boolean;
  /** modify existing browser history entry or add new one when clicking on game */
  shouldModifyBrowserHistoryEntry?: boolean;
}

export interface IGameWrapperProps extends IGameProps {
  getGameUrl?: (game: IGameWithPlaceholder) => string;
  game: IGameWithPlaceholder;
  index: number;
}
