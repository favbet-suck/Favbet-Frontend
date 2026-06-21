import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { CURRENCY_TYPE } from '@namespace/payments-sw';
import IconMap from '../../../FirstSection/components/ModalPaymentMethods/components/CryptoMethods/components/CryptoCard/icons';

import styles from './index.module.css';

export const ChangeMethod = ({
  method,
  handleChangeMethod,
  isCrypto,
  currency
}) => {
  const { t } = useI18n();
  const normalizedIcon =
    method === 'BASIC_CARD' ? 'bank_transfer' : method.toLowerCase();
  const Icon = IconMap[method?.toUpperCase()] || null;

  const iconSrc =
    isCrypto && method === CURRENCY_TYPE.CRYPTO
      ? `/minio/currencies/wallets/${currency}.svg`
      : `/minio/payadmitIconsPopup/${normalizedIcon}.svg`;

  return (
    <Box
      className={styles.changeMethodWrapper}
      align="center"
      justify="between"
      gap="mxxs"
    >
      <Box align="center" gap="mxxs">
        {Icon ? (
          <Icon className={styles.icon} />
        ) : (
          <img key={method} alt="" src={iconSrc} className={styles.icon} />
        )}
        <AText color="po_subheader_txt_color_1" breed="B" size="m">
          {t(
            `web.paymentsPopup.changeMethod.${isCrypto && method === 'crypto' ? currency : method}`
          )}
        </AText>
      </Box>
      <Box
        onClick={handleChangeMethod}
        className={styles.changeMethodButton}
        flexShrink={0}
      >
        <AText color="txt_color_1" breed="R" size="s">
          {t('web.paymentsPopup.changeMethod.button')}
        </AText>
      </Box>
    </Box>
  );
};
