import { useMemo } from 'react';
import { isNumber } from 'lodash-es';
import { useScreenSize } from '@namespace/device';
import {
  ROWS_WITH_GAMES,
  TWO_GAMES_PER_ROW_BREAKPOINT
} from '../../../constants';
import { useCalcWideGamesAmount } from '../useCalcWideGamesAmount';
import { prepareLobbyGamesList } from './helpers';
import { GamesListWithPossibleScrollAndResizeProps } from './types';

const kindMap: Record<string, number> = {
  [ROWS_WITH_GAMES.ONE]: 1,
  [ROWS_WITH_GAMES.TWO]: 2,
  [ROWS_WITH_GAMES.THREE]: 3
};

type UseGetPreparedGamesListDataPropsType = Pick<
  GamesListWithPossibleScrollAndResizeProps,
  | 'areCustomGamesSizes'
  | 'games'
  | 'instaGames'
  | 'kind'
  | 'areGamesCardsMinimised'
  | 'showInstaGamesView'
  | 'isDesktopHorizontalScroll'
>;

export const useGetPreparedGamesListData = ({
  areCustomGamesSizes,
  games = [],
  instaGames = [],
  kind,
  areGamesCardsMinimised,
  showInstaGamesView,
  isDesktopHorizontalScroll
}: UseGetPreparedGamesListDataPropsType) => {
  const screenSize = useScreenSize(true);
  const isMobileGridView = screenSize <= TWO_GAMES_PER_ROW_BREAKPOINT;
  const kindNumber = isNumber(kind) ? kind : kindMap[kind];

  const areGamesScrollable =
    areGamesCardsMinimised || Boolean(isDesktopHorizontalScroll);

  const preparedGamesList = useMemo(
    () =>
      areCustomGamesSizes
        ? prepareLobbyGamesList({
            games,
            instaGames,
            rowsAmount: kindNumber,
            screenSize,
            areGamesScrollable
          })
        : games,
    [
      games,
      instaGames,
      kindNumber,
      screenSize,
      areGamesScrollable,
      areCustomGamesSizes
    ]
  );

  const wideGamesAmount = useCalcWideGamesAmount(
    instaGames?.length,
    games?.length
  );

  const wideGamesList = useMemo(() => {
    if (areCustomGamesSizes) {
      return [];
    }
    return showInstaGamesView ? instaGames.slice(0, 1 * wideGamesAmount) : [];
  }, [showInstaGamesView, instaGames, wideGamesAmount, areCustomGamesSizes]);

  return {
    preparedGamesList,
    isMobileGridView,
    wideGamesList,
    kindNumber
  };
};
