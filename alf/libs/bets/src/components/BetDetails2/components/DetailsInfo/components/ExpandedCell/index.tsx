import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';

import styles from '../../index.module.css';

type ExpandedCellProps = {
  header: string;
  data: string | number;
  secondData?: string | number;
  currency?: string;
};

export const ExpandedCell = ({
  header,
  data,
  secondData,
  currency = ''
}: ExpandedCellProps) => (
  <Box justify="between" className={styles.details}>
    <AText size="s" color="txt_color_7" className={styles.header}>
      {header}
    </AText>
    {secondData ? (
      <Box>
        <Amount
          amount={data}
          noFormattedAmount={data}
          currentAmountColor="po_txt_color_3"
          convertedAmountColor="po_txt_color_3"
          currentAmountBreed="B"
          convertedAmountBreed="B"
          additionalFormatting={true}
        />
        <AText size="s" color="po_txt_color_3" bred="B">
          /
        </AText>
        <Amount
          amount={`${secondData} ${currency}`}
          noFormattedAmount={secondData}
          currentAmountColor="po_txt_color_3"
          convertedAmountColor="po_txt_color_3"
          currentAmountBreed="B"
          convertedAmountBreed="B"
          additionalFormatting={true}
        />
      </Box>
    ) : (
      <Amount
        amount={`${data} ${currency}`}
        noFormattedAmount={data}
        currentAmountColor="po_txt_color_3"
        convertedAmountColor="po_txt_color_3"
        currentAmountBreed="B"
        convertedAmountBreed="B"
        additionalFormatting={true}
      />
    )}
  </Box>
);
