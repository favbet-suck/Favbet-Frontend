import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { ArticleListItem as ArticleListItemType } from '../../types';

import styles from './index.module.css';

type ArticleListItemProps = ArticleListItemType & {
  hideSeparator?: boolean;
  classNames?: {
    wrapper?: string;
    contentWrapper?: string;
    descriptionWrapper?: string;
    imageWrapper?: string;
    title?: string;
    description?: string;
    date?: string;
  };
};

export const ArticleListItem = ({
  title,
  shortDescription,
  publishingDate,
  image,
  slug,
  hideSeparator = false,
  classNames
}: ArticleListItemProps) => {
  const { f } = useI18n();
  const { blog } = useGeneralRoutes();
  const DATE_FORMATS_TYPES = f.getFormats();

  return (
    <Box className={clsx(styles.articleItemWrapper, classNames?.wrapper)}>
      <LocalizedLink
        to={`${blog}/${slug}`}
        className={clsx(
          styles.articleItemImageWrapper,
          classNames?.imageWrapper
        )}
      >
        <img src={image} alt={title} className={styles.articleItemImage} />
      </LocalizedLink>
      <Box
        className={clsx(styles.articleItemContent, classNames?.contentWrapper)}
      >
        <Box
          className={clsx(
            styles.articleItemDescription,
            classNames?.descriptionWrapper
          )}
        >
          <LocalizedLink to={`${blog}/${slug}`}>
            <AText
              size="xl"
              breed="B"
              className={clsx(styles.articleItemTitle, classNames?.title)}
            >
              {title}
            </AText>
          </LocalizedLink>
          <AText
            size="m"
            breed="R"
            className={clsx(
              styles.articleItemDescriptionText,
              classNames?.description
            )}
          >
            {shortDescription}
          </AText>
        </Box>
        <AText size="m" breed="B" className={classNames?.date}>
          {f
            .getDateTime({ date: publishingDate })
            .toFormat(DATE_FORMATS_TYPES.API)}
        </AText>
      </Box>
      {!hideSeparator && (
        <Box component="hr" className={styles.articleItemSeparator} />
      )}
    </Box>
  );
};
