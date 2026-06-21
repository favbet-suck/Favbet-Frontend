import { isNumber } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LOBBY_GAMES_SECTION_COUNT } from '../../../constants';
import { useGetCasinoLobbyConfigs } from '../../../hooks';
import { IGamesConfig, IGameWithPlaceholder } from '../../../types';

const MAX_GAMES_IN_ONE_ROW = 8;
const MAX_GAMES_IN_ONE_ROW_MOBILE = 5;
const MAX_GAMES_IN_ONE_ROW_MINIMISED = 12;

const getMaxGamesInOneRow = ({
  areGamesCardsMinimised,
  isDesktop
}: {
  areGamesCardsMinimised: boolean;
  isDesktop: boolean;
}) => {
  if (areGamesCardsMinimised) {
    return MAX_GAMES_IN_ONE_ROW_MINIMISED;
  }
  if (isDesktop) {
    return MAX_GAMES_IN_ONE_ROW;
  }
  return MAX_GAMES_IN_ONE_ROW_MOBILE;
};

export const useLobbyGamesRowsConfig = ({
  id,
  categoryGames
}: {
  id: string;
  categoryGames: IGameWithPlaceholder[];
}) => {
  const { areGamesCardsMinimised, areCustomGamesSizesOnLobby } =
    useGetCasinoLobbyConfigs();
  const { isDesktop, isTablet } = useDeviceStore();

  const maxGamesInOneRow = getMaxGamesInOneRow({
    areGamesCardsMinimised,
    isDesktop
  });

  const {
    categoriesRows = [],
    defaultRowsNumber = isDesktop || isTablet ? 2 : 3
  } = (useComponentConfig() as Partial<IGamesConfig>) || {};
  const categoryConfig = categoriesRows.find(
    (category) => category.categoryName === id
  );
  const kind = categoryConfig?.rows || defaultRowsNumber;

  const maxPossibleRowsAmount = Math.ceil(
    categoryGames.length / maxGamesInOneRow
  );
  const preparedKind = isNumber(kind)
    ? Math.min(maxPossibleRowsAmount, kind)
    : kind;
  const maxGamesAmount = isNumber(kind)
    ? Math.max(preparedKind * maxGamesInOneRow, LOBBY_GAMES_SECTION_COUNT)
    : LOBBY_GAMES_SECTION_COUNT;

  return {
    slicedGames: areCustomGamesSizesOnLobby
      ? categoryGames
      : categoryGames.slice(0, maxGamesAmount),
    preparedKind: areCustomGamesSizesOnLobby ? kind : preparedKind,
    areCustomGamesSizesOnLobby
  };
};
