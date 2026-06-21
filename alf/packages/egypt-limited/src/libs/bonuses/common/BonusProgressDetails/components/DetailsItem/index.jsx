import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

const formatDisplayValue = ({ value, amount, currency }) => {
  if (amount !== undefined && currency !== undefined) {
    return `${amount} ${currency}`;
  }

  if (typeof value === 'string' && value.endsWith('%') && value.length > 1) {
    const displayValue = value.replace('%', '').replace(/\.00$/, '').trim();
    return (
      <>
        <span>{displayValue}</span>
        <span className={styles.symbol}>%</span>
      </>
    );
  }

  return String(value);
};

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
}) => {
  return (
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
        className={styles.valueWrapper}
      >
        {formatDisplayValue({ value, amount, currency })}
      </AText>
    </Box>
  );
};
