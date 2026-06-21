import { GamesListWithPossibleScrollAndResizeProps } from '../GamesList/GamesListWithPossibleScrollAndResize/types';
import { IGamesListClassNamesProp, IGamesListProps } from '../GamesList/types';
import { IGamesListCarouselProps } from '../GamesListCarousel/types';
import {
  GamesSectionHeaderProps,
  IGamesSectionHeaderClassNames
} from '../GamesSectionHeader/types';

interface IGamesSectionClassNames {
  sectionClassName?: string;
  gamesHeaderClassName?: string;
}

type GameSectionGamesListCommonProps = Omit<
  IGamesListProps,
  'onGameClick' | 'page' | 'onChangePage' | 'id'
>;

type GameSectionGamesSectionHeaderCommonProps = Omit<
  GamesSectionHeaderProps,
  'className' | 'classNames'
>;

export type GamesSectionProps = GameSectionGamesListCommonProps &
  Pick<
    GamesListWithPossibleScrollAndResizeProps,
    | 'areGamesCardsMinimised'
    | 'areCustomGamesSizes'
    | 'isDesktopHorizontalScroll'
    | 'fitColumnsAmountToGamesAmount'
  > &
  GameSectionGamesSectionHeaderCommonProps & {
    classNames?: IGamesListClassNamesProp &
      IGamesSectionClassNames &
      IGamesSectionHeaderClassNames;
    isPaginationEnabled?: boolean;
    isFetching?: boolean;
    total?: number;
    page?: number;
    handlePageChange?: (newPage: number) => void;
  };

type GameSectionCarouselGameSectionHeaderCommonProps = Omit<
  GamesSectionHeaderProps,
  'onViewAllClick' | 'className' | 'classNames'
>;
type GameSectionCarouselGamesListCarouselCommonProps = Omit<
  IGamesListCarouselProps,
  'className' | 'classNames' | 'onGameClick'
>;
export type GamesSectionCarouselProps =
  GameSectionCarouselGameSectionHeaderCommonProps &
    GameSectionCarouselGamesListCarouselCommonProps & {
      classNames?: {
        cardItemClassName?: string;
        sectionClassName?: string;
        gamesHeaderClassName?: string;
      };
      isDesktopHorizontalScroll?: boolean;
      areGamesCardsMinimised?: boolean;
    };
