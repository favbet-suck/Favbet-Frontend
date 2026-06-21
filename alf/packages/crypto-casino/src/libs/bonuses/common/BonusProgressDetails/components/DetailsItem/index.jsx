import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const DetailsItem = ({
  name,
  value,
  amount,
  currency,
  isAlwaysWithoutOpacity = false,
  isNotDisabled,
  direction = 'column',
  className,
  textSize = 'm'
}) => (
  <Box
    key={name}
    direction={direction}
    flex="1"
    className={clsx([
      isAlwaysWithoutOpacity && styles.noOpacity,
      isNotDisabled && styles.notDisabled,
      className
    ])}
    gap="xs"
  >
    <AText breed="R" size={textSize} color="po_txt_color_3">
      {name}
    </AText>
    <AText
      breed="B"
      size="m"
      color="po_txt_color_1"
      className={styles.itemValueText}
    >
      {`${amount && currency ? `${amount} ${currency}` : value}`}
    </AText>
  </Box>
);
