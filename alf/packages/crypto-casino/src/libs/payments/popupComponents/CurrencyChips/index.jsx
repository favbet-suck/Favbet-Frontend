import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useCurrencyChips } from '../../hooks/useCurrencyChips';

import styles from './index.module.css';

export const CurrencyChips = ({
  maxAmount,
  currency,
  onChange,
  ratesByEUR
}) => {
  const { isMaxAllowed, formattedChips } = useCurrencyChips({
    currency,
    maxAmount,
    ratesByEUR
  });

  return (
    <Box
      className={clsx(styles.container, {
        [styles.icreased]: isMaxAllowed
      })}
    >
      {formattedChips.map(({ label, value }) => {
        if (value === 0) {
          return null;
        }

        const handleChange = () => {
          onChange(value);
        };

        return (
          <Box
            key={value}
            align="center"
            justify="center"
            onClick={handleChange}
            className={styles.chip}
          >
            <AText size="l" breed="BU">
              {label}
            </AText>
          </Box>
        );
      })}
    </Box>
  );
};
