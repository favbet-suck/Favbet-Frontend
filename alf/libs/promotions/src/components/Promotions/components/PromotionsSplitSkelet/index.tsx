import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { SkeletSplitItem } from '../../../../common/SkeletSplitItem';

import styles from './index.module.css';

export const PromotionsSplitSkelet = ({
  className
}: {
  className?: string;
}) => {
  const { isMobile, isTablet } = useDeviceStore();
  if (isMobile) {
    return (
      <Box
        direction="column"
        padding="ms 0"
        gap="ms"
        data-role="promotions-skeleton-wrapper"
      >
        <Box
          className={`${styles.skeletWrapper} ${className}`}
          data-role="promotions-skeleton-1"
        >
          <SkeletSplitItem className={styles.skeletItemMobile} />
        </Box>
      </Box>
    );
  }

  if (isTablet) {
    return (
      <Box
        direction="column"
        padding="ms 0"
        gap="ms"
        data-role="promotions-skeleton-wrapper"
      >
        <Box
          className={`${styles.skeletWrapper} ${className}`}
          data-role="promotions-skeleton-1"
        >
          <SkeletSplitItem className={styles.skeletItemTablet} />
          <SkeletSplitItem className={styles.skeletItemTablet} />
        </Box>
      </Box>
    );
  }

  return (
    <Box direction="column" padding="ms 0" gap="ms">
      <Box
        className={`${styles.skeletWrapper} ${className}`}
        data-role="promotions-skeleton-1"
      >
        <SkeletSplitItem className={styles.skeletItem} />
        <SkeletSplitItem className={styles.skeletItem} />
        <SkeletSplitItem className={styles.skeletItem} />
        <SkeletSplitItem
          className={clsx(styles.skeletItem, styles.lastBlock)}
        />
      </Box>
    </Box>
  );
};
