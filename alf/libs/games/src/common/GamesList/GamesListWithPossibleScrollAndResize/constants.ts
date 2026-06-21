import { GameSizeUnion } from '../../../types';

export const gameSizeTypeToGameCellsAmountMap: Record<GameSizeUnion, number> = {
  standard: 1,
  wide: 2,
  vertical: 2,
  large: 4
};
