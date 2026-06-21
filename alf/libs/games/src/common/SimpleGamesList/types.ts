import { IGameWithPlaceholder } from '../../types';

export interface ISimpleGamesListProps {
  games?: IGameWithPlaceholder[];
  showMoreUrl?: string;
  serviceUrl?: string;
  classNames?: {
    gameItemClassName?: string;
    gamesListClassName?: string;
  };
  rowsStep?: number;
  rowsPaginationLimit?: number;
  gameBackTo?: string;
  onShowAllGames?: () => Promise<void>;
  isLoading?: boolean;
}
