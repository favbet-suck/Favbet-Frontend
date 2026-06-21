import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';

import styles from '../index.module.css';

export const AmountColumn = ({ currency, amount }) => {
  const { isDesktop } = useDeviceStore();
  const cellValue = `${amount} ${currency}`;
  return (
    <Box
      data-role="transaction-amount"
      align="center"
      gap="s"
      className={styles.amountColumn}
    >
      <AText size={isDesktop ? 'm' : 's'} breed={isDesktop ? 'R' : 'B'}>
        {cellValue}
      </AText>
    </Box>
  );
};
