import { useEffect } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useRouteParams, useSearchParams } from '@namespace/router';
import { ARTICLES_ALL_CATEGORY_SLUG } from '../../constants';
import { articlesActions } from '../../store';

const {
  FETCH_CATEGORIES,
  FETCH_ARTICLES,
  FETCH_ARTICLE,
  SET_ARTICLES_CATEGORY,
  SET_ARTICLE_DETAILS_PAGE
} = articlesActions;

export const ArticlesWrapper = () => {
  const { isDesktop } = useDeviceStore();
  const { language } = useI18n();
  const { blog } = useGeneralRoutes();
  const { articleId } = useRouteParams(`${blog}/:articleId`);
  const { page, category: categoryId, tag: tagId } = useSearchParams();
  const isArticleDetailsPage = !!articleId;
  const device = isDesktop ? FORM_FACTORS_MAP.DESKTOP : FORM_FACTORS_MAP.MOBILE;

  useEffect(() => {
    if (isArticleDetailsPage) {
      return;
    }

    FETCH_CATEGORIES({ device, language });
  }, [device, language, isArticleDetailsPage]);

  useEffect(() => {
    SET_ARTICLE_DETAILS_PAGE({ isArticleDetailsPage });

    if (isArticleDetailsPage) {
      FETCH_ARTICLE({
        device,
        language,
        slug: articleId
      });
    }
  }, [isArticleDetailsPage, device, language, articleId]);

  useEffect(() => {
    if (isArticleDetailsPage) {
      return;
    }

    SET_ARTICLES_CATEGORY({
      categoryId: categoryId ?? ARTICLES_ALL_CATEGORY_SLUG
    });

    const currentPage = Number(page) || 1;
    const limit = currentPage > 1 ? (currentPage - 1) * 15 + 16 : 16;

    FETCH_ARTICLES({
      device,
      language,
      categoryId,
      tagId,
      isInitial: true,
      limit
    });
  }, [device, language, categoryId, tagId, isArticleDetailsPage]);

  return null;
};
