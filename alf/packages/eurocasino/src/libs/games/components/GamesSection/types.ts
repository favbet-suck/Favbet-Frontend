import { SECTION_TYPES, WIDGET_TYPES } from '@namespace/games';
import { OnGameClick } from '@namespace/games/src/types';
import { IGamesListProps } from '../GamesList/types';

type GameSectionGamesListCommonProps = Omit<
  IGamesListProps,
  'onGameClick' | 'page' | 'onChangePage' | 'id'
>;

export type GamesSectionProps = GameSectionGamesListCommonProps & {
  isPaginationEnabled?: boolean;
  isFetching?: boolean;
  page?: number;
  handlePageChange?: (newPage: number) => void;
  title?: string;
  viewAll?: string;
  logo?: string;
  total?: number;
  type?: typeof SECTION_TYPES | typeof WIDGET_TYPES;
  classNames?: IGamesListProps['classNames'] & {
    sectionClassName?: string;
    headerTitleClassName?: string;
  };
  onGameClickWithAnalytics?: OnGameClick;
};
