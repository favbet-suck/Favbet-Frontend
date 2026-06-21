import {
  ControlsType,
  IGamesConfig,
  IGameWithPlaceholder,
  OnGameClick
} from '@namespace/games/src/types';
import { IGameWrapperProps } from '../../types';

export type GamesListClassNamesProp = {
  cardItemClassName?: string;
  gamesListClassName?: string;
  searchGamesList?: string;
  rowsClassName?: string;
};

export interface IGamesListProps
  extends Omit<
    IGameWrapperProps,
    | 'game'
    | 'index'
    | 'isLoggedInUser'
    | 'isLaunchOnTap'
    | 'isMobileGridView'
    | 'showAnimation'
  > {
  games?: IGameWithPlaceholder[];
  wideGames?: IGameWithPlaceholder[];
  firstGamePreview?: boolean;
  kind?: number | string;
  classNames?: GamesListClassNamesProp;
  config?: IGamesConfig;
  onGameClick?: OnGameClick;
  insertedGridTopComponent?: React.ReactNode;
  showInstaGamesView?: boolean;
  isPopularGamesList?: boolean;
  isExternal?: boolean;
  page?: number;
  onChangePage?: (page: number) => void;
  id?: string;
  pageSize?: number;
  onShowMoreClick?: () => void;
  isWithLiveRtpInfo?: boolean;
  isPlexAllGamesLoaded?: boolean;
  isPlexLoading?: boolean;
  isShowJackpotTicker?: boolean;
  isLaunchOnTap?: boolean;
  isHideLastGamesColumn?: boolean;
  isPlayGamesSectionView?: boolean;
  controls?: ControlsType;
  isHorizontalScrollDisabled?: boolean;
}
