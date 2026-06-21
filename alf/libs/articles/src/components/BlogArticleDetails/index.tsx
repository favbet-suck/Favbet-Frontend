import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { InnerHtmlContent } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { ErrorPage as DefaultErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import { useThemeComponents } from '@namespace/themes';
import { useArticlesStore } from '../../store';
import { Image } from '../../types';
import { BlogPageTitle } from '../BlogPageTitle';
import { ArticleDetailsSkelet } from './components/ArticleDetailsSkelet';
import { ArticleImage } from './components/ArticleImage';
import { ArticleText } from './components/ArticleText';
import { TagsList } from './components/TagsList';
import { TitleAndDate } from './components/TitleAndDate';

import styles from './index.module.css';

export const BlogArticleDetails = () => {
  const { t } = useI18n();
  const { ErrorPage = DefaultErrorPage } = useThemeComponents();
  const { article, isArticleLoading } = useArticlesStore([
    'article',
    'isArticleLoading'
  ]);
  const { page404Config } = useOtherSettings();
  const page404Type = page404Config?.global;

  if (isArticleLoading) {
    return (
      <>
        <BlogPageTitle />
        <ArticleDetailsSkelet />
      </>
    );
  }

  if (!article) {
    return (
      <ErrorPage
        errorCode="404"
        image={page404Type?.images}
        text={t(page404Type?.text) || t('404page.pageNotFound')}
        buttonText={t(page404Type?.buttonText) || t('404page.home')}
      />
    );
  }

  const { slug, pageItems = [], tags } = article;

  const articleImage = pageItems.find((item) => item.item === 'image')
    ?.value as Image | null;
  const title = pageItems.find((item) => item.item === 'title')?.value as
    | string
    | null;
  const publishingDate = pageItems.find(
    (item) => item.item === 'publishingDate'
  )?.value as string | null;
  const shortDescription = pageItems.find(
    (item) => item.item === 'shortDescription'
  )?.value as string | null;

  const pageContent = pageItems.map((item) => {
    if (item.item === 'translationKey') {
      return (
        <ArticleText
          key={`${item.item}-${item.value}`}
          text={item.value as string | null}
        />
      );
    }

    if (item.item === 'htmlSnippet' && item.value) {
      return (
        <InnerHtmlContent
          key={`${item.item}-${item.value}`}
          html={item.value as string | null}
        />
      );
    }

    return null;
  });

  return (
    <>
      <BlogPageTitle />
      <Box className={styles.contentWrapper}>
        <ArticleImage slug={slug} imageValue={articleImage} />
        <Box className={styles.articleDetailsWrapper}>
          <TitleAndDate title={title} publishingDate={publishingDate} />
          <ArticleText text={shortDescription} />
          {pageContent}
          <TagsList tags={tags} />
        </Box>
      </Box>
    </>
  );
};
