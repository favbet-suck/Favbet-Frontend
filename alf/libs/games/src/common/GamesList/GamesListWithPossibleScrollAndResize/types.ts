import {
  CasinoTypeUnion,
  IGamesConfig,
  IGameWithPlaceholder,
  INormalizedGame,
  OnGameClick
} from '../../../types';
import { IGameWrapperProps } from '../../types';
import { IGamesListClassNamesProp } from '../types';

export type GamesListWithPossibleScrollAndResizeProps = Omit<
  IGameWrapperProps,
  | 'game'
  | 'index'
  | 'isLoggedInUser'
  | 'isLaunchOnTap'
  | 'isMobileGridView'
  | 'showAnimation'
  | 'isGameCardMinimised'
  | 'casinoType'
> & {
  games?: IGameWithPlaceholder[];
  instaGames?: IGameWithPlaceholder[];
  kind: number | string;
  classNames?: IGamesListClassNamesProp;
  config?: IGamesConfig;
  onGameClick?: OnGameClick;
  id?: string;
  isLaunchOnTap?: boolean;
  casinoType?: CasinoTypeUnion;
  showInstaGamesView?: boolean;
  firstGamePreview?: boolean;
  areGamesCardsMinimised?: boolean;
  areCustomGamesSizes?: boolean;
  isDesktopHorizontalScroll?: boolean;
  fitColumnsAmountToGamesAmount?: boolean;
  setIsHorizontalScrollDisabled?: (isDisabled: boolean) => void;
};

export type FillGamesListWithGameSizeTypeArgs = {
  games: IGameWithPlaceholder[];
  instaGames: IGameWithPlaceholder[];
};

export type SliceLobbyGamesListToFitInGrid = {
  formattedGames: INormalizedGame[];
  maxGameGridCellsAmount: number;
};

export type PrepareLobbyGamesListArgs = FillGamesListWithGameSizeTypeArgs & {
  rowsAmount: number;
  screenSize: number;
  areGamesScrollable: boolean;
};
