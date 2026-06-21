import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';

import styles from './index.module.css';

const TaxLine = ({ label, value, currency, align = 'start' }) => (
  <Box justify="between" align={align} className={styles.taxLine}>
    <AText
      size="s"
      color="betslip_txt_color_1"
      className={styles.labelClassName}
    >
      {label}
    </AText>
    <Amount
      amount={`${value} ${currency}`}
      noFormattedAmount={value}
      currentAmountBreed="B"
      currentAmountColor="betslip_txt_color_5"
      convertedAmountColor="betslip_txt_color_4"
      convertedAmountBreed="B"
      className={styles.amountClassName}
    />
  </Box>
);

export default TaxLine;
