import { IGamesConfig, IGameWithPlaceholder, OnGameClick } from '../../types';
import { IGameProps, IGameWrapperProps } from '../types';

export interface IGamesListClassNamesProp {
  cardItemClassName?: string;
  gamesListClassName?: string;
  searchGamesList?: string;
  gameListWrapperClassName?: string;
}

export type IGamesListProps = Omit<
  IGameWrapperProps,
  | 'game'
  | 'index'
  | 'isLoggedInUser'
  | 'isLaunchOnTap'
  | 'isMobileGridView'
  | 'showAnimation'
  | 'isGameCardMinimised'
> & {
  games?: IGameWithPlaceholder[];
  instaGames?: IGameWithPlaceholder[];
  firstGamePreview?: boolean;
  kind?: number | string;
  classNames?: IGamesListClassNamesProp;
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
  isPlexAllGamesLoaded?: boolean;
  isPlexLoading?: boolean;
  isLaunchOnTap?: boolean;
} & Pick<IGameProps, 'onTapGameClick'>;
