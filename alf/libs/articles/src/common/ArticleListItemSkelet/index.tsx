import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const ArticleListItemSkelet = ({
  classNames
}: {
  classNames?: {
    wrapper?: string;
    image?: string;
    contentWrapper?: string;
    descriptionWrapper?: string;
    title?: string;
    description?: string;
    date?: string;
  };
}) => (
  <Box className={clsx(styles.skeletonWrapper, classNames?.wrapper)}>
    <Box
      className={clsx(styles.shimmer, styles.imageSkelet, classNames?.image)}
    />
    <Box className={clsx(styles.contentWrapper, classNames?.contentWrapper)}>
      <Box
        className={clsx(
          styles.descriptionWrapper,
          classNames?.descriptionWrapper
        )}
      >
        <Box
          className={clsx(
            styles.shimmer,
            styles.titleSkelet,
            classNames?.title
          )}
        />
        <Box
          className={clsx(
            styles.shimmer,
            styles.descriptionSkelet,
            classNames?.description
          )}
        />
      </Box>
      <Box
        className={clsx(styles.shimmer, styles.dateSkelet, classNames?.date)}
      />
    </Box>
  </Box>
);
