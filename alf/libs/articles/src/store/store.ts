import {
  createHookStore,
  createUseSelector,
  STORE_NAMES
} from '@namespace/helpers-store';
import { ArticlesState } from '../types';

export const initialState: ArticlesState = {
  isCategoriesLoading: false,
  isArticlesLoading: false,
  isArticleLoading: false,
  isArticleDetailsPage: false,
  categoryId: null,
  article: null,
  categories: null,
  articles: null,
  totalArticles: 0
};

export const useArticlesStore = createHookStore<ArticlesState>(
  STORE_NAMES.ARTICLES,
  initialState
);

export const useArticlesSelector =
  createUseSelector<ArticlesState>(useArticlesStore);
