import { Box } from '@alf/uikit';
import { SkeletItem } from '../../../../common/SkeletItem';

import styles from './index.module.css';

export const BonusesSkelet = ({ className }: { className?: string }) => (
  <Box
    className={`${styles.skeletWrapper} ${className}`}
    data-role="bonuses-skeleton"
  >
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
    <SkeletItem className={styles.skeletItem} />
  </Box>
);
