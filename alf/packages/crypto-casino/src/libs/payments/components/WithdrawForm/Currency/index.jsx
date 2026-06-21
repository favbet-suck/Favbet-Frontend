import { AText, Box } from '@alf/uikit';
import { PAYMENT_TYPES, useGetPaymentService } from '@namespace/payments-sw';

import styles from '../index.module.css';

export const Currency = () => {
  const { currencyCode } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  return (
    <Box
      className={styles.currencyWrapper}
      component="span"
      direction="column"
      justify="start"
    >
      <AText color="input_txt" breed="R" size="m">
        {currencyCode}
      </AText>
    </Box>
  );
};
