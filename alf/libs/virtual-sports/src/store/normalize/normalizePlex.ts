import {
  IGamePlex,
  IGetFeedCategoryResponse,
  IGetFeedProviderResponse
} from '@namespace/games/src/types';
import {
  NormalizedCollectionType,
  ParsedVsFeedType,
  VsCategoryType,
  VsGameType,
  VsProviderType
} from '../../types/index';

type PlexGameWithProvider = IGamePlex & {
  providerId?: string;
  providerName?: string;
};

const normalizeVsGamesPlex = (
  games: PlexGameWithProvider[]
): NormalizedCollectionType<VsGameType> => {
  const normalizedVsGames: Record<string, VsGameType> = {};
  const gamesIds: string[] = [];

  games.forEach((game) => {
    const { launchId: launchGameId } = game;

    const lobbyImage = game.image;

    normalizedVsGames[game.id] = {
      ...game,
      gameCode: game.id,
      launchGameId:
        typeof launchGameId === 'number'
          ? launchGameId.toString()
          : launchGameId,
      hasDemoSupport: game.supportDemo,
      provider: game.providerId || '',
      categoryName: game.name,
      categoryId: game.id,
      isFrame: true,
      lobbyImage,
      gameId: game.id
    };

    gamesIds.push(game.id);
  });

  return {
    data: normalizedVsGames,
    ids: [...new Set(gamesIds)],
    isLoaded: true
  };
};

const normalizeVsCategoriesPlex = (
  categories: IGetFeedCategoryResponse[]
): NormalizedCollectionType<VsCategoryType> => {
  const normalizedCategories = categories.reduce<
    NormalizedCollectionType<VsCategoryType>
  >(
    (acc, category) => {
      return {
        ...acc,
        data: {
          ...acc.data,
          [category.id]: {
            games: category.games.map((game) => game.id),
            id: category.id,
            nameTranslationKey: category.name
          }
        },
        ids: [...acc.ids, category.id]
      };
    },
    {
      data: {},
      ids: [],
      isLoaded: true
    }
  );

  return normalizedCategories;
};

const normalizeVsProvidersPlex = (
  providers: IGetFeedProviderResponse[]
): NormalizedCollectionType<VsProviderType> => {
  return providers.reduce<NormalizedCollectionType<VsProviderType>>(
    (acc, provider) => {
      return {
        ...acc,
        data: {
          ...acc.data,
          [provider.id]: {
            ...provider,
            categoryId: provider.id,
            categoryName: provider.name,
            providerId: provider.id,
            providerName: provider.name,
            providerLogo: provider.logo,
            providerColoredLogo: provider.logoColored,
            serviceId: provider.serviceId?.toString(),
            games: provider.games.map((game) => game.id)
          }
        },
        ids: [...acc.ids, provider.id]
      };
    },
    {
      data: {},
      ids: [],
      isLoaded: true
    }
  );
};

export const parseVsGamesPlex = ({
  categoriesData,
  providersData,
  feedName
}: {
  categoriesData: IGetFeedCategoryResponse[];
  providersData: IGetFeedProviderResponse[];
  feedName: string;
}): ParsedVsFeedType => {
  const normalizedCategories = normalizeVsCategoriesPlex(categoriesData);
  const allGames: PlexGameWithProvider[] = [];
  categoriesData.forEach((category) => allGames.push(...category.games));
  providersData.forEach((provider) =>
    allGames.push(
      ...provider.games.map((game) => ({
        ...game,
        providerId: provider.id,
        providerName: provider.name
      }))
    )
  );

  const normalizedGames = normalizeVsGamesPlex(allGames);

  return {
    feedName,
    categories: normalizedCategories,
    providers: normalizeVsProvidersPlex(providersData),
    games: normalizedGames
  };
};
