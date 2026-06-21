import { ControlsType, IGamesConfig } from '@namespace/games/src/types';

export type FilteredCasinoGamesProps = {
  controls?: ControlsType;
  isFetching?: boolean;
  config: IGamesConfig;
};
