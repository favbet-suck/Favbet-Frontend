import { Box, Overlay } from '@alf/uikit';
import { CommonLoader } from '@namespace/common';
import { useSetActivePaymentType } from '@namespace/payments-sw';
import { useIsServiceAllowed, useSetActivePaymentService } from '../../hooks';
import { CountryIsNotSupported } from '../CountryIsNotSupported';

import styles from './index.module.css';

export const PaymentsView = ({ children, type, isAllPaymentMethodsEmpty }) => {
  const { isServiceAllowed, isLoading } = useIsServiceAllowed(type);
  useSetActivePaymentType(type);
  const { isPaymentServicesLoaded } = useSetActivePaymentService(type);

  if (!isPaymentServicesLoaded || isLoading) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  if (!isServiceAllowed || isAllPaymentMethodsEmpty) {
    return <CountryIsNotSupported />;
  }

  return (
    <Box justify="center" className={styles.formWrapper}>
      <Box direction="column" gap="ms" className={styles.formContainer}>
        {children}
      </Box>
    </Box>
  );
};
