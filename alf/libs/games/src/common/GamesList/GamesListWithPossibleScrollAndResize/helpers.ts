import {
  GameSizeUnion,
  IGameWithPlaceholder,
  INormalizedGame
} from '../../../types';
import { getGamesPerRowByScreenSize } from '../../../utils';
import { gameSizeTypeToGameCellsAmountMap } from './constants';
import {
  FillGamesListWithGameSizeTypeArgs,
  PrepareLobbyGamesListArgs,
  SliceLobbyGamesListToFitInGrid
} from './types';

const getGameSizeType = (game: INormalizedGame): GameSizeUnion => {
  const { gamesImages } = game;
  if (gamesImages.largeImage) {
    return 'large';
  }
  if (gamesImages.verticalImage) {
    return 'vertical';
  }
  if (gamesImages.wideImage) {
    return 'wide';
  }
  return 'standard';
};

const fillGamesListWithGameSizeType = ({
  games,
  instaGames
}: FillGamesListWithGameSizeTypeArgs) =>
  games.map((game) => {
    const isNonStandardGameSize = instaGames.some(
      (instaGame) => instaGame.gameId === game.gameId
    );
    const gameSizeType: GameSizeUnion = isNonStandardGameSize
      ? getGameSizeType(game)
      : 'standard';

    return { ...game, gameSizeType };
  });

const sliceLobbyGamesListToFitInGrid = ({
  formattedGames,
  maxGameGridCellsAmount
}: SliceLobbyGamesListToFitInGrid) => {
  let slicedLobbyGamesListCellsAmount = 0;
  const preparedLobbyGamesList: INormalizedGame[] = [];

  formattedGames.forEach((game) => {
    const gameCellsAmount =
      gameSizeTypeToGameCellsAmountMap[game.gameSizeType || 'standard'];
    if (
      slicedLobbyGamesListCellsAmount + gameCellsAmount <=
      maxGameGridCellsAmount
    ) {
      preparedLobbyGamesList.push(game);
      slicedLobbyGamesListCellsAmount += gameCellsAmount;
    }
  });

  return preparedLobbyGamesList;
};

export const prepareLobbyGamesList = ({
  games,
  instaGames,
  rowsAmount,
  screenSize,
  areGamesScrollable
}: PrepareLobbyGamesListArgs): IGameWithPlaceholder[] => {
  if ([...games, ...instaGames].some((game) => game.isPlaceholder)) {
    return games.map((game) => ({ ...game, gameSizeType: 'standard' }));
  }

  const formattedGames = fillGamesListWithGameSizeType({
    games,
    instaGames
  });
  const maxGameGridCellsAmount =
    (getGamesPerRowByScreenSize({
      screenSize,
      areGamesScrollable
    }) ?? 0) * rowsAmount;

  const slicedGamesList = sliceLobbyGamesListToFitInGrid({
    formattedGames,
    maxGameGridCellsAmount
  });

  return slicedGamesList;
};
