import { IGamesConfig, IGameWithPlaceholder } from '@namespace/games/src/types';

export type CasinoProviderSectionProps = {
  kind: string;
  games: IGameWithPlaceholder[];
  config: IGamesConfig;
  isPaginationEnabled?: boolean;
  excludedBonusGamesList?: number[] | null;
  page?: number;
  handlePageChange?: (newPage: number) => void;
};
