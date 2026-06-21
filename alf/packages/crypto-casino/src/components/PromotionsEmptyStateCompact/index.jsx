import { PromotionsEmptyStateCompact as CorePromotionsEmptyStateCompact } from '@namespace/promotions';

import styles from './index.module.css';

export const PromotionsEmptyStateCompact = (props) => {
  return (
    <CorePromotionsEmptyStateCompact
      {...props}
      customCategoriesWrapperClassName={styles.categoriesWrapper}
    />
  );
};
