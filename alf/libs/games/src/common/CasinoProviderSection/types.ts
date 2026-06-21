import { IGamesConfig, IGameWithPlaceholder } from '../../types';

export interface ICasinoProviderSectionProps {
  kind: string;
  games: IGameWithPlaceholder[];
  config: IGamesConfig;
  isPaginationEnabled?: boolean;
  excludedBonusGamesList?: number[] | null;
  page?: number;
  handlePageChange?: (newPage: number) => void;
  collectionName?: string;
}
