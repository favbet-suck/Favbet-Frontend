import type { IGetFeedCategoryResponse } from '../../../types';
import { plexFeedInitialLoadState } from '../../constants';
import { normalizePlexCategories } from '../../normalize';
import { GamesStorageType } from '../../types';

type PlexGetCategoriesStatePreparator = (args: {
  state: GamesStorageType;
  feedName?: string;
  lang?: string;
  data: IGetFeedCategoryResponse[];
}) => GamesStorageType;

export const plexGetCategoriesStatePreparator: PlexGetCategoriesStatePreparator =
  ({ state, feedName, lang, data }) => {
    const normalizedCategories = normalizePlexCategories(data);
    return {
      ...state,
      games: {
        ...state.games,
        data: {
          ...state.games.data,
          ...normalizedCategories.games
        },
        launchIdToGameId: {
          ...state.games.launchIdToGameId,
          ...normalizedCategories.launchIdToGameId
        }
      },
      // feed stuf below:
      ...(feedName
        ? {
            feeds: {
              ...state.feeds,
              [feedName]: {
                ...(state.feeds[feedName] ?? plexFeedInitialLoadState),
                categories: normalizedCategories.categories,
                isCategoriesLoading: false,
                isCategoriesLoaded: true,
                loadedFeedLang: lang
              }
            }
          }
        : {})
    };
  };
