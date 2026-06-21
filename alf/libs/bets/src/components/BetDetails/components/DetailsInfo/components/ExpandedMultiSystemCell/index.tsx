import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { ExpandedMultiSystemCellProps } from '../../../types';

import styles from '../../index.module.css';

export const ExpandedMultiSystemCell = ({
  header = '',
  data = [],
  amountField
}: ExpandedMultiSystemCellProps) => (
  <Box direction="column" className={styles.combinationDetailsCell}>
    <AText breed="BU" size="m" color="txt_color_7">
      {header}
    </AText>
    {data.map((item) =>
      amountField ? (
        <Amount
          key={item}
          amount={item}
          convertedAmountColor="po_txt_color_3"
          convertedAmountSize="m"
          currentAmountColor="po_txt_color_3"
          currentAmountSize="m"
        />
      ) : (
        <AText size="m" color="txt_color_7" key={item}>
          {item}
        </AText>
      )
    )}
  </Box>
);
