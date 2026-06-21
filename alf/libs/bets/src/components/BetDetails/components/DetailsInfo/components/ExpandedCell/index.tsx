import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { ExpandedCellProps } from '../../../types';

import styles from '../../index.module.css';

export const ExpandedCell = ({
  header,
  data,
  currency = ''
}: ExpandedCellProps) => (
  <Box justify="between" className={styles.details}>
    <AText size="s" color="txt_color_7" className={styles.header}>
      {header}
    </AText>
    <Amount
      amount={`${data} ${currency}`}
      noFormattedAmount={data}
      currentAmountColor="po_txt_color_3"
      convertedAmountColor="po_txt_color_3"
      currentAmountBreed="B"
      convertedAmountBreed="B"
      additionalFormatting={true}
    />
  </Box>
);
