import { useEffect, useState } from 'react';
import { shuffle } from 'lodash-es';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { IS_USE_PLEX_API } from '../../constants';
import { useIsFeedDataLoaded } from '../../store';
import {
  normalizeGamesFromCms,
  normalizePlexGames
} from '../../store/normalize';
import type { GamesProvidersType, IGames, INormalizedGame } from '../../types';
import { getFeedGames, getGamesByLaunchIds, getRecommendedGames } from '../api';

// todo move to common types after merge TS to devel
export interface RecommendedCategory {
  categoryGames: INormalizedGame[];
  isCategoryLoading: boolean;
  maxGamesAmount: number;
}

interface FetchParams {
  feedName: string;
  suggesterServiceEntityName: string;
  gamesAmount: number;
  platform: ReturnType<typeof useGetPlatform>;
  game: INormalizedGame;
}

const useFetchRecommendedGamesDataInLaunchedGamePlex = ({
  feedName,
  suggesterServiceEntityName,
  gamesAmount,
  platform,
  game
}: FetchParams) => {
  const isFeedLoaded = useIsFeedDataLoaded(feedName) ?? false;

  const [state, setState] = useState<RecommendedCategory>({
    categoryGames: [],
    isCategoryLoading: !isFeedLoaded,
    maxGamesAmount: gamesAmount
  });

  const { language: lang } = useI18n();

  useEffect(() => {
    if (isFeedLoaded) {
      return;
    }

    (async () => {
      try {
        const { data } = await getRecommendedGames(suggesterServiceEntityName);
        const ids = shuffle(data.internal_game_ids).slice(0, gamesAmount + 1);
        const gamesData = await getFeedGames({
          lang,
          platform,
          feedName,
          filter: { limit: 24, launchId: ids }
        });

        // todo remove type cast
        const normalized = normalizePlexGames(gamesData.games);

        const categoryGamesNormalized = Object.values(normalized.data)
          .filter(({ gameId }) => {
            return gameId !== game.gameId;
          })
          .slice(0, gamesAmount);

        setState({
          categoryGames: categoryGamesNormalized || [],
          isCategoryLoading: false,
          maxGamesAmount: gamesAmount
        });
      } catch (err) {
        console.error(err);
        setState((s) => ({ ...s, isCategoryLoading: false }));
      }
    })();
  }, [isFeedLoaded, suggesterServiceEntityName, gamesAmount, platform, game]);

  return state;
};

const useFetchRecommendedGamesDataInLaunchedGameNonPlex = ({
  feedName,
  suggesterServiceEntityName,
  gamesAmount,
  platform,
  game
}: FetchParams) => {
  const isFeedLoaded = useIsFeedDataLoaded(feedName) ?? false;
  const [state, setState] = useState<RecommendedCategory>({
    categoryGames: [],
    isCategoryLoading: !isFeedLoaded,
    maxGamesAmount: gamesAmount
  });

  useEffect(() => {
    if (isFeedLoaded) {
      return;
    }

    (async () => {
      try {
        const { data } = await getRecommendedGames(suggesterServiceEntityName);
        const ids = shuffle(data.internal_game_ids).slice(0, gamesAmount + 1);
        const gamesData = await getGamesByLaunchIds(ids);

        // todo remove type cast
        const normalized = normalizeGamesFromCms({
          games: gamesData.games as unknown as IGames,
          providers: gamesData.providers as unknown as GamesProvidersType,
          platformArg: platform
        });

        const categoryGamesNormalized = Object.values(normalized.data)
          .filter(({ gameId }: INormalizedGame) => {
            return gameId !== game.gameId;
          })
          .slice(0, gamesAmount);

        setState({
          categoryGames: categoryGamesNormalized || [],
          isCategoryLoading: false,
          maxGamesAmount: gamesAmount
        });
      } catch (err) {
        console.error(err);
        setState((s) => ({ ...s, isCategoryLoading: false }));
      }
    })();
  }, [isFeedLoaded, suggesterServiceEntityName, gamesAmount, platform, game]);

  return state;
};

export const useFetchRecommendedGamesDataInLaunchedGame = IS_USE_PLEX_API
  ? useFetchRecommendedGamesDataInLaunchedGamePlex
  : useFetchRecommendedGamesDataInLaunchedGameNonPlex;
