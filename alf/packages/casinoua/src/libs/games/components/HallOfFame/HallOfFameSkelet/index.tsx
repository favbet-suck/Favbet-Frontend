import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const HallOfFameSkelet = ({ className }: { className?: string }) => (
  <Box className={clsx([className])} direction="column" gap="m">
    <Box className={clsx([styles.headerBlock, styles.shimer])} />
    <Box className={clsx([styles.top3BlockWrapper])} gap="m">
      <Box className={clsx([styles.shimer, styles.top3BlockItem])} />
      <Box className={clsx([styles.shimer, styles.top3BlockItem])} />
      <Box className={clsx([styles.shimer, styles.top3BlockItem])} />
    </Box>
    <Box className={styles.gridBlocksWrapper} gap="xs" direction="column">
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
      <Box className={clsx([styles.gridBlock, styles.shimer])} />
    </Box>
  </Box>
);
