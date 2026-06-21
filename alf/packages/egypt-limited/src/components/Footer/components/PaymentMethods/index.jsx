import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const PaymentMethods = ({ paymentMethods = [] }) => {
  const { t } = useI18n();

  const { deposit } = useGeneralRoutes();

  return (
    <Box gap="m" direction="column">
      <AText breed="B">{t('footer.navigation.payments')}</AText>
      <Box align="start" gap="s" wrap="wrap">
        {paymentMethods.map((icon) => (
          <Box
            key={icon}
            padding="s"
            to={deposit}
            component={LocalizedLink}
            className={styles.paymentMethod}
          >
            <img src={icon} alt="payment method" />
          </Box>
        ))}
      </Box>
    </Box>
  );
};
