import { Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { LocalizedLink } from '@namespace/i18n';
import imagesMap from '../../../../libs/icons2/images';

import styles from './index.module.css';

type PaymentMethodItem = {
  icon: string;
  serviceId?: number;
};

const paymentsListDefault = [
  {
    icon: '/minio/footer/snippets/payments/visamasterpay.svg',
    serviceId: 10594
  },
  { icon: imagesMap['images/payments/cryptocurrency/dash'], serviceId: 10134 },
  { icon: imagesMap['images/payments/cryptocurrency/TRX'], serviceId: 10134 },
  { icon: imagesMap['images/payments/cryptocurrency/Doge'], serviceId: 10134 },
  {
    icon: imagesMap['images/payments/cryptocurrency/bitcoin'],
    serviceId: 10134
  },
  {
    icon: imagesMap['images/payments/cryptocurrency/etherium'],
    serviceId: 10134
  }
];

const PaymentMethods = () => {
  const { deposit } = useGeneralRoutes();
  const { footer } = useOtherSettings();
  const { footerPaymentsList = paymentsListDefault } = footer || {};
  const firstPaymentMethodItem = footerPaymentsList[0];
  const restPaymentMethods = footerPaymentsList.slice(1);

  return (
    <Box direction="column" className={styles.paymentMethodsWrapper}>
      <Box className={styles.payments} align="center" gap="s">
        <Box flexGrow={1}>
          <Box
            className={styles.firstPaymentMethod}
            component={LocalizedLink}
            // @ts-expect-error TODO: same issue with box props here in case when component is passed
            to={`${deposit}${firstPaymentMethodItem?.serviceId ? `?serviceId=${firstPaymentMethodItem?.serviceId}` : ''}`}
          >
            <img src={firstPaymentMethodItem?.icon} alt="" />
          </Box>
        </Box>
        <Box className={styles.divider} />
        {restPaymentMethods.map((props: PaymentMethodItem) => (
          <Box key={`${props?.icon}-paymethods`}>
            <Box
              component={LocalizedLink}
              // @ts-expect-error TODO: same issue with box props here in case when component is passed
              to={`${deposit}${props?.serviceId ? `?serviceId=${props?.serviceId}` : ''}`}
            >
              <img src={props?.icon} key={props?.icon} alt="" />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default PaymentMethods;
