import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { CellProps } from '../../../types';

import styles from '../../index.module.css';

export const Cell = ({ header, data, className = '' }: CellProps) => (
  <Box direction="column" className={clsx(styles.detailsItem, className)}>
    <AText size="s" color="po_txt_color_3">
      {header}
    </AText>
    <AText size="l" color="po_txt_color_1" className={styles.detailsData}>
      {data}
    </AText>
  </Box>
);
