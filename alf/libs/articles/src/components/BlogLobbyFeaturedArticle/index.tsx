import { ArticleListItem } from '../../common/ArticleListItem';
import { ArticleListItemSkelet } from '../../common/ArticleListItemSkelet';
import { useArticlesStore } from '../../store';

import styles from './index.module.css';

export const BlogLobbyFeaturedArticle = () => {
  const { isArticlesLoading, articles } = useArticlesStore([
    'isArticlesLoading',
    'articles'
  ]);
  const featuredArticle = articles?.[0];

  if (isArticlesLoading) {
    return (
      <ArticleListItemSkelet
        classNames={{
          wrapper: styles.featuredArticleWrapper,
          image: styles.featuredArticleImageWrapper,
          contentWrapper: styles.featuredArticleContentWrapper,
          descriptionWrapper: styles.featuredArticleDescriptionWrapper,
          title: styles.featuredArticleTitleSkelet,
          description: styles.featuredArticleDescriptionSkelet,
          date: styles.featuredArticleDateSkelet
        }}
      />
    );
  }

  if (!featuredArticle) {
    return null;
  }

  return (
    <ArticleListItem
      {...featuredArticle}
      hideSeparator={true}
      classNames={{
        wrapper: styles.featuredArticleWrapper,
        imageWrapper: styles.featuredArticleImageWrapper,
        contentWrapper: styles.featuredArticleContentWrapper,
        descriptionWrapper: styles.featuredArticleDescriptionWrapper,
        title: styles.featuredArticleTitle,
        description: styles.featuredArticleDescription,
        date: styles.featuredArticleDate
      }}
    />
  );
};
