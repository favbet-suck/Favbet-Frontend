import { memo } from 'react';
import clsx from 'clsx';
import { SearchEmpty } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import GamesList from '../../common/GamesList';
import { IS_USE_PLEX_API, ROWS_WITH_GAMES } from '../../constants';
import { useGetCasinoLobbyConfigs } from '../../hooks';
import { useExcludedActiveBonusGamesList } from '../../store';
import type {
  CasinoTypeUnion,
  INormalizedGame,
  OnGameClick
} from '../../types';
import { gamesPlaceholder } from '../../utils';

import styles from './index.module.css';

type SearchResultGamesProps = {
  games: INormalizedGame[] | undefined;
  isFeedLoaded: boolean;
  casinoType: CasinoTypeUnion;
  gamesListId?: string;
  onGameClick: OnGameClick;
  page?: number;
  onChangePage?: (page: number) => void;
  classNames?: Record<string, string>;
  isPlexAllGamesLoaded?: boolean;
  isPlexLoading?: boolean;
  areGamesFiltered: boolean;
};

const getGamesList = ({
  isFeedLoaded,
  games,
  areGamesFiltered
}: {
  isFeedLoaded: boolean;
  games?: INormalizedGame[];
  areGamesFiltered: boolean;
}) => {
  if (!isFeedLoaded || !areGamesFiltered) {
    return gamesPlaceholder;
  }

  return games;
};

export const SearchResultGames = memo(
  ({
    games,
    isFeedLoaded,
    casinoType,
    gamesListId,
    onGameClick,
    page,
    onChangePage,
    classNames = {},
    isPlexAllGamesLoaded,
    isPlexLoading,
    areGamesFiltered
  }: SearchResultGamesProps) => {
    const { t } = useI18n();
    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
    const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();

    if (games?.length || !isFeedLoaded || isPlexLoading) {
      return (
        <div
          className={clsx([
            styles.resultsWrapper,
            areGamesCardsMinimised && styles.resultsWrapperMinimised
          ])}
          data-role="search-result-games-wrapper"
        >
          <GamesList
            key={gamesListId}
            casinoType={casinoType}
            games={getGamesList({
              isFeedLoaded,
              games,
              areGamesFiltered
            })}
            excludedBonusGamesList={excludedBonusGamesList}
            {...(IS_USE_PLEX_API
              ? {
                  isPlexAllGamesLoaded,
                  isPlexLoading,
                  kind:
                    isPlexLoading && !games?.length
                      ? ROWS_WITH_GAMES.ALL
                      : ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION
                }
              : {
                  kind: ROWS_WITH_GAMES.ALL
                })}
            onGameClick={onGameClick}
            page={page}
            sectionName="casino_search"
            onChangePage={onChangePage}
            classNames={{ ...classNames }}
            {...(gamesListId ? { id: gamesListId } : {})}
          />
        </div>
      );
    }

    return (
      !!games &&
      !isPlexLoading && (
        <>
          <SearchEmpty
            classNames={{
              text: styles.searchEmptyText,
              infoText: styles.searchEmptyInfoText
            }}
            text={t('casinoGames.notFound')}
            infoText={t('web.games.search.sorry')}
          />
        </>
      )
    );
  }
);
