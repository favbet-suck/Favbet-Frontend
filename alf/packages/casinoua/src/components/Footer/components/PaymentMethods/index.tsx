import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { OtherSettingsFooter } from '../../types';

import styles from './index.module.css';

const paymentsListDefault = [
  '/minio/footer/snippets/payments/visamasterpay.svg',
  '/minio/footer/snippets/payments/gpay.svg',
  '/minio/footer/snippets/payments/applepay.svg',
  '/minio/footer/snippets/payments/easypay.svg',
  '/minio/footer/snippets/payments/city24.svg'
];

const PaymentMethods = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { deposit } = useGeneralRoutes();
  const { footer }: { footer: OtherSettingsFooter } = useOtherSettings();

  const { footerPaymentsList = paymentsListDefault } = footer || {};

  return (
    <Box direction="column" flex="1" className={styles.paymentMethodsWrapper}>
      <AText breed="BU" size="l" color="footer_txt_2">
        {t('footer.navigation.payments')}
      </AText>
      <Box className={styles.payments}>
        {footerPaymentsList.map((icon, index) => {
          return (
            <Box
              key={`${icon}-paymethods`}
              component={LocalizedLink}
              // @ts-expect-error TODO: same issue with box props here in case when component is passed
              to={deposit}
              {...(!isDesktop ? { flex: '1' } : {})}
              {...(!isDesktop
                ? (index > 0 &&
                    index !== footerPaymentsList.length - 1 && {
                      justify: 'center'
                    }) ||
                  (index === footerPaymentsList.length - 1 && {
                    justify: 'end'
                  })
                : {})}
            >
              <img src={icon} key={icon} alt="" />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default PaymentMethods;
