import clsx from 'clsx';
import PropTypes from 'prop-types';
import { Box } from '@alf/uikit';
import { PROMO_TYPES, SkeletItem as SkeletonItem } from '@namespace/promotions';

import styles from './index.module.css';

const config = {
  [PROMO_TYPES.promotion]: { items: [1, 2, 3, 4, 5, 6], isSingleColumn: false },
  [PROMO_TYPES.tournament]: { items: [1, 2, 3, 4], isSingleColumn: true }
};

export const Skeleton = ({ type }) => {
  const { items, isSingleColumn } = config[type];

  return (
    <Box gap="l" direction="column" data-role={`${type}-skeleton`}>
      <SkeletonItem className={styles.skeletonHeader} />
      <Box
        className={clsx(
          styles.skeletonWrapper,
          isSingleColumn && styles.singleColumn
        )}
      >
        {items.map((value) => (
          <SkeletonItem
            key={`${type}-skeleton-${value}`}
            className={clsx(
              styles.skeletonItem,
              isSingleColumn
                ? styles.skeletonItemLarge
                : styles.skeletonItemSmall
            )}
          />
        ))}
      </Box>
    </Box>
  );
};

Skeleton.propTypes = {
  type: PropTypes.oneOf(Object.values(PROMO_TYPES)).isRequired
};
