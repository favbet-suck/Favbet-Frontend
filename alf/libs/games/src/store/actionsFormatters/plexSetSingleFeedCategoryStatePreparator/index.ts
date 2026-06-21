import { plexFeedInitialLoadState } from '../../constants';
import { normalizePlexCategories } from '../../normalize';
import { GamesStorageType, PlexSetSingleFeedCategoryArgs } from '../../types';

type PlexSetSingleFeedCategoryStatePreparator = (
  args: PlexSetSingleFeedCategoryArgs & { state: GamesStorageType }
) => GamesStorageType;

export const plexSetSingleFeedCategoryStatePreparator: PlexSetSingleFeedCategoryStatePreparator =
  ({ state, feedName, data }) => {
    const normalizedCategories = normalizePlexCategories([data]);
    const [categoryKey, categoryData] = Object.entries(
      normalizedCategories.categories.data
    )[0];

    return {
      ...state,
      feeds: {
        ...state.feeds,
        [feedName]: {
          ...(state.feeds[feedName] ?? plexFeedInitialLoadState),
          categories: {
            data: {
              ...(state.feeds[feedName]?.categories?.data ?? {}),
              [categoryKey]: {
                ...(state.feeds[feedName]?.categories?.data[categoryKey] ?? {}),
                ...categoryData,
                games: [
                  ...new Set([
                    ...(state.feeds[feedName]?.categories?.data[categoryKey]
                      ?.games ?? []),
                    ...(categoryData.games ?? [])
                  ])
                ],
                instantGames: [
                  ...new Set([
                    ...(state.feeds[feedName]?.categories?.data[categoryKey]
                      ?.instantGames ?? []),
                    ...(categoryData.instantGames ?? [])
                  ])
                ]
              }
            },
            ids: [
              ...new Set([
                ...(state.feeds[feedName]?.categories?.ids ?? []),
                ...(normalizedCategories.categories.ids ?? [])
              ])
            ]
          }
        }
      }
    };
  };
