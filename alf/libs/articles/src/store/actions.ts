import { BaseStore, makeActions } from '@namespace/helpers-store';
import { getArticle } from '../api/getArticle';
import { getArticles } from '../api/getArticles';
import { getCategories } from '../api/getCategories';
import { ArticlesState } from '../types';
import { useArticlesStore } from './store';

export const actionsCreator = ({
  setState,
  getState
}: BaseStore<ArticlesState>) => ({
  FETCH_CATEGORIES: async ({
    device,
    language
  }: {
    device: string;
    language: string;
  }) => {
    setState({
      isCategoriesLoading: true
    });

    try {
      const categories = await getCategories({
        device,
        language
      });

      setState({
        categories
      });
    } finally {
      setState({
        isCategoriesLoading: false
      });
    }
  },
  FETCH_ARTICLES: async ({
    device,
    language,
    categoryId,
    tagId,
    offset,
    limit,
    isInitial = false
  }: {
    device: string;
    language: string;
    categoryId?: string;
    tagId?: string;
    offset?: number;
    limit?: number;
    isInitial?: boolean;
  }) => {
    const { articles } = getState();

    setState({
      isArticlesLoading: true
    });

    try {
      const articlesResponse = await getArticles({
        device,
        language,
        categoryId,
        tagId,
        offset,
        limit
      });

      setState({
        articles: isInitial
          ? articlesResponse.articles
          : [...(articles ?? []), ...articlesResponse.articles],
        totalArticles: articlesResponse.total
      });
    } catch {
      setState({
        articles: []
      });
    } finally {
      setState({
        isArticlesLoading: false
      });
    }
  },
  FETCH_ARTICLE: async ({
    device,
    language,
    slug
  }: {
    device: string;
    language: string;
    slug: string;
  }) => {
    setState({
      isArticleLoading: true
    });

    try {
      const articleResponse = await getArticle({
        device,
        language,
        slug
      });

      setState({
        article: articleResponse
      });
    } finally {
      setState({
        isArticleLoading: false
      });
    }
  },
  SET_ARTICLES_CATEGORY: ({ categoryId }: { categoryId: string }) => {
    setState({
      categoryId
    });
  },
  SET_ARTICLE_DETAILS_PAGE: ({
    isArticleDetailsPage
  }: {
    isArticleDetailsPage: boolean;
  }) => {
    setState({ isArticleDetailsPage });
  }
});

export const articlesActions = makeActions(actionsCreator, useArticlesStore);
