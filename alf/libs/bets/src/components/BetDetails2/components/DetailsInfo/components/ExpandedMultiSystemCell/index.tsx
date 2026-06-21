import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';

import styles from '../../index.module.css';

type ExpandedMultiSystemCellProps = {
  header?: string;
  data?: Array<string | number>;
  amountField?: boolean;
};

export const ExpandedMultiSystemCell = ({
  header = '',
  data = [],
  amountField
}: ExpandedMultiSystemCellProps) => (
  <Box
    direction="column"
    className={`${styles.combinationDetailsCell} ${
      amountField && styles.amountField
    }`}
  >
    <AText breed="BU" size="m" color="txt_color_7">
      {header}
    </AText>
    {data.map((item) =>
      amountField ? (
        <Amount
          amount={item}
          convertedAmountColor="po_txt_color_3"
          convertedAmountSize="m"
          currentAmountColor="po_txt_color_3"
          currentAmountSize="m"
          key={`${header}-${item}`}
        />
      ) : (
        <AText size="m" color="txt_color_7" key={`${header}-${item}`}>
          {item}
        </AText>
      )
    )}
  </Box>
);
