import { useSearchParams } from 'react-router';
import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '@namespace/common';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { ArticleListItem } from '../../common/ArticleListItem';
import { ArticleListItemSkelet } from '../../common/ArticleListItemSkelet';
import { articlesActions, useArticlesStore } from '../../store';

import styles from './index.module.css';

const { FETCH_ARTICLES } = articlesActions;

export const BlogLobbyArticlesList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { ArticlesEmptyState = NoData } = useThemeComponents();
  const { isArticlesLoading, articles, totalArticles } = useArticlesStore([
    'isArticlesLoading',
    'articles',
    'totalArticles'
  ]);
  const { blog } = useGeneralRoutes();
  const [, ...articlesWithoutFeatured] = articles || [];
  const device = isDesktop ? FORM_FACTORS_MAP.DESKTOP : FORM_FACTORS_MAP.MOBILE;

  const onShowMoreArticlesClickHandler = () => {
    const currentPage = searchParams.get('page') || 1;
    const currentCategory = searchParams.get('category') || '';
    const currentTag = searchParams.get('tag') || '';
    const newParams = new URLSearchParams(searchParams.toString());

    newParams.set('page', (Number(currentPage) + 1).toString());

    setSearchParams(newParams);

    FETCH_ARTICLES({
      device,
      language,
      offset: articles!.length,
      categoryId: currentCategory || undefined,
      tagId: currentTag || undefined,
      limit: 15
    });
  };

  if (!isArticlesLoading && articles?.length === 0) {
    return <ArticlesEmptyState customKey="blog.lobby.nodata.title" />;
  }

  const content =
    isArticlesLoading && !articles ? (
      <>
        <ArticleListItemSkelet />
        <ArticleListItemSkelet />
        <ArticleListItemSkelet />
      </>
    ) : (
      articlesWithoutFeatured.map((article) => (
        <LocalizedLink key={article.slug} to={`${blog}/${article.slug}`}>
          <ArticleListItem
            classNames={{
              description: styles.articleItemDescription
            }}
            {...article}
          />
        </LocalizedLink>
      ))
    );

  return (
    <Box className={styles.articlesListWrapper}>
      <Box component="hr" className={styles.articleListSeparator} />
      <Box className={styles.articlesList}>{content}</Box>
      {totalArticles > (articles?.length ?? 0) && (
        <Box className={styles.articlesListLoadMore}>
          <Button
            size="l"
            className={styles.articlesListLoadMoreButton}
            disabled={isArticlesLoading}
            processing={isArticlesLoading}
            onClick={onShowMoreArticlesClickHandler}
          >
            {t('blog.lobby.showMore')}
          </Button>
        </Box>
      )}
    </Box>
  );
};
