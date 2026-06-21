import { Box } from '@alf/uikit';
import { SkeletItem } from '../../../../common/SkeletItem';

import styles from './index.module.css';

export const PromotionsSkelet = ({ className }: { className?: string }) => (
  <Box
    className={`${styles.skeletWrapper} ${className}`}
    data-role="promotions-skeleton"
  >
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
  </Box>
);
