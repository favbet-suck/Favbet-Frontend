import { get, isEmpty } from 'lodash-es';
import { IGetGamesFeedResponse } from '@namespace/games/src/hooks/api/getGamesFeed';
import { IGames } from '@namespace/games/src/types';
import {
  NormalizedCollectionType,
  ParsedVsFeedType,
  RawCmsFeedContentItemType,
  RawCmsProviderType,
  VsCategoryType,
  VsGameType,
  VsProviderType
} from '../../types/index';

const normalizeVsGamesFromCms = (
  games: IGames
): NormalizedCollectionType<VsGameType> => {
  const normalizedVsGames: Record<string, VsGameType> = {};
  const ids: string[] = [];

  for (const [key, game] of Object.entries(games)) {
    const {
      gameId,
      supportDemo: hasDemoSupport,
      providerId,
      launchGameId
    } = game;

    const lobbyImage =
      game.desktop?.gameImage ||
      game.tablet?.gameImage ||
      game.mobile?.gameImage;

    normalizedVsGames[key] = {
      ...game,
      gameCode: gameId,
      launchGameId,
      hasDemoSupport: Boolean(hasDemoSupport),
      provider: providerId,
      categoryName: game.gameName,
      categoryId: gameId,
      isFrame: true,
      lobbyImage: lobbyImage || '',
      gameId
    };

    ids.push(key);
  }

  return { data: normalizedVsGames, ids, isLoaded: true };
};

const normalizeVsCategoriesFromCms = (
  categories: string[],
  content: Record<string, RawCmsFeedContentItemType>,
  normalizedGames: NormalizedCollectionType<VsGameType>
): NormalizedCollectionType<VsCategoryType> =>
  categories.reduce<NormalizedCollectionType<VsCategoryType>>(
    (acc, categoryId) => {
      const item = content[categoryId];

      if (isEmpty(item) || item.games.length === 0) {
        return acc;
      }

      const filteredGames = item.games.filter(
        (gameId) => normalizedGames.data[gameId]
      );

      if (filteredGames.length === 0) {
        return acc;
      }

      const { name } = item;

      return {
        ...acc,
        data: Object.assign(acc.data, {
          [name]: {
            id: name,
            ...item.settings,
            games: filteredGames
          }
        }),
        ids: [...acc.ids, name],
        isLoaded: true
      };
    },
    { data: {}, ids: [], isLoaded: true }
  );

export const normalizeVsProvidersFromCms = (
  providersKeys: string[],
  content: Record<string, RawCmsFeedContentItemType>,
  providers: Record<string, RawCmsProviderType>,
  normalizedGames: NormalizedCollectionType<VsGameType>
): NormalizedCollectionType<VsProviderType> => {
  const normalizedContentProviders = providersKeys.reduce<{
    data: Record<string, VsProviderType>;
    ids: string[];
  }>(
    (acc, key) => {
      const item = content[key];
      const provider = providers[item.name] || ({} as RawCmsProviderType);

      if (isEmpty(provider) || item.games.length === 0) {
        return acc;
      }

      const filteredGames = item.games.filter(
        (gameId) => normalizedGames.data[gameId]
      );

      if (filteredGames.length === 0) {
        return acc;
      }

      return {
        data: Object.assign(acc.data, {
          [provider.providerId]: {
            ...item,
            ...provider,
            games: filteredGames,
            name: item.name,
            categoryName: provider.providerName,
            categoryId: provider.providerId,
            isFrame: true
          }
        }),
        ids: [...acc.ids, provider.providerId]
      };
    },
    { data: {}, ids: [] }
  );

  return {
    ...normalizedContentProviders,
    data: {
      ...providers,
      ...normalizedContentProviders.data
    } as Record<string, VsProviderType>,
    isLoaded: true
  };
};

export const parseVsGamesFeed = ({
  data,
  feedName
}: {
  data: IGetGamesFeedResponse;
  feedName: string;
}): ParsedVsFeedType => {
  const gamesFeed = data?.feeds.find((feed) => feed.feedName === feedName);
  const actualGamesFeed = gamesFeed || {
    ...(get(data, 'feeds[0]') || {}),
    feedName: get(data, 'feeds[0].feedName') || feedName,
    categories: get(data, 'feeds[0].categories') || [],
    providers: get(data, 'feeds[0].providers') || [],
    content: get(data, 'feeds[0].content') || {}
  };
  const normalizedGames = normalizeVsGamesFromCms(data.games);

  return {
    feedName: actualGamesFeed.feedName,
    categories: normalizeVsCategoriesFromCms(
      actualGamesFeed.categories,
      actualGamesFeed.content,
      normalizedGames
    ),
    providers: normalizeVsProvidersFromCms(
      actualGamesFeed.providers,
      actualGamesFeed.content,
      data.providers,
      normalizedGames
    ),
    games: normalizedGames
  };
};
