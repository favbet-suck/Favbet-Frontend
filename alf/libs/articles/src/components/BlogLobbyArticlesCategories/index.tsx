import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { CategoriesSkelet } from '../../common/CategoriesSkelet';
import { ARTICLES_ALL_CATEGORY_SLUG } from '../../constants';
import { useArticlesStore } from '../../store';
import { CategoriesNativeSlider } from './components/CategoriesNativeSlider';
import { CategoriesSwiperWithNavigation } from './components/CategoriesSwiperWithNavigation';

import styles from './index.module.css';

export const BlogLobbyArticlesCategories = () => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const { blog } = useGeneralRoutes();

  const {
    isCategoriesLoading,
    categories,
    articles,
    categoryId: selectedCategoryId
  } = useArticlesStore([
    'isCategoriesLoading',
    'categories',
    'articles',
    'categoryId'
  ]);

  if (isCategoriesLoading) {
    return (
      <CategoriesSkelet classNames={{ wrapper: styles.categoriesWrapper }} />
    );
  }

  if (
    !categories ||
    categories.length <= 1 ||
    !articles ||
    articles.length === 0
  ) {
    return null;
  }

  const selectedCategoryIndex =
    categories.findIndex((category) => category.slug === selectedCategoryId) ??
    0;

  const categoriesItems = [
    {
      title: t('blog.lobby.categories.all'),
      slug: ARTICLES_ALL_CATEGORY_SLUG
    },
    ...categories
  ].map(({ slug, title }) => (
    <LocalizedLink
      key={slug}
      to={`${blog}/${slug === ARTICLES_ALL_CATEGORY_SLUG ? '' : `?category=${slug}`}`}
      className={clsx(styles.categoryWrapper, {
        [styles.categoryActive]: selectedCategoryId === slug
      })}
    >
      <AText breed="B" size="xl" className={styles.categoryName}>
        {title}
      </AText>
    </LocalizedLink>
  ));

  if (isDesktop) {
    return (
      <Box className={styles.categoriesWrapper}>
        <CategoriesSwiperWithNavigation
          selectedCategoryIndex={selectedCategoryIndex}
        >
          {categoriesItems}
        </CategoriesSwiperWithNavigation>
      </Box>
    );
  }

  return (
    <Box className={styles.categoriesWrapper}>
      <Box component="hr" className={styles.categoriesSeparator} />
      <CategoriesNativeSlider
        selectedCategoryIndex={selectedCategoryIndex}
        categoriesItems={categoriesItems}
      />
    </Box>
  );
};
