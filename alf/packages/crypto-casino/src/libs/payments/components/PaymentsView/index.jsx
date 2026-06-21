import { Box, Overlay } from '@alf/uikit';
import { CommonLoader } from '@namespace/common';
import {
  PAYMENT_TYPES,
  useSetActivePaymentService,
  useSetActivePaymentType
} from '@namespace/payments-sw';
import { useIsServiceAllowed } from '../../hooks';
import { CountryIsNotSupported } from '../CountryIsNotSupported';
import { PaymentCarousel } from '../PaymentCarousel';

import styles from './index.module.css';

export const PaymentsView = ({
  children,
  type,
  withCarousel,
  isAllPaymentMethodsEmpty
}) => {
  const { isServiceAllowed, isLoading } = useIsServiceAllowed(type);
  useSetActivePaymentType(type);
  const { isPaymentServicesLoaded } = useSetActivePaymentService(
    type === PAYMENT_TYPES.DEPOSIT_FIAT || type === PAYMENT_TYPES.WITHDRAW_FIAT
  );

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
    <Box justify="center">
      <Box direction="column" gap="ms" className={styles.formContainer}>
        {withCarousel && <PaymentCarousel />}
        {children}
      </Box>
    </Box>
  );
};
