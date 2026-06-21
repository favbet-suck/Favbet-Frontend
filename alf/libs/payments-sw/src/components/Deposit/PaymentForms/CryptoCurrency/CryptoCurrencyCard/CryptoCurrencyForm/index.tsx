import { FC } from 'react';
import { Box, InfoMessage, QRCode } from '@alf/uikit';
import { BonusSlider } from '@namespace/bonuses';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import CryptoAddressField from '../CryptoAddressField';
import TagField from '../TagField';

import styles from './index.module.css';

const CONFIRMATIONS = {
  BTC: 1,
  USDTE: 10,
  USDTT: 19,
  ETH: 10,
  LTC: 6,
  BCH: 6,
  TRX: 19,
  XRP: 3,
  BNB: 0,
  DOGE: 6,
  ADA: 15,
  USDC: 10
};

type CryptoCurrencyFormProps = {
  symbol: string;
  address?: string;
  tag?: string;
  hasBonus: boolean;
};

const CryptoCurrencyForm: FC<CryptoCurrencyFormProps> = ({
  symbol,
  address = '',
  tag,
  hasBonus
}) => {
  const { t } = useI18n();
  const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
  const confirmations = CONFIRMATIONS[symbol as keyof typeof CONFIRMATIONS];

  return (
    <Box
      direction="column"
      className={`${styles.wrapper} ${styles.currencyForm}`}
    >
      <Box direction="row" gap="ms">
        {isDesktop && (
          <Box className={styles.qrCodeWrapper}>
            <QRCode value={address} size={192} />
          </Box>
        )}
        <Box direction="column">
          <InfoMessage className={styles.infoMessage}>
            {t('crypto.deposit.info', [confirmations])}
          </InfoMessage>
          {!isDesktop && (
            <Box className={styles.qrCodeWrapper}>
              <QRCode value={address} size={192} />
            </Box>
          )}
          <CryptoAddressField
            name="crytpoAddressField"
            value={address}
            label={t('crypto.address.field.info', [symbol])}
            classNames={{ labelClassName: styles.cryptoAddressFieldLabel }}
          />
          <InfoMessage
            icon="info"
            breed="R"
            className={styles.currencyInfoMessage}
          >
            {t('balance.deposit.crypto.currency.info', [symbol])}
          </InfoMessage>
          {tag && (
            <TagField
              value={tag}
              label={t('crypto.address.field.memo')}
              classNames={{ labelClassName: styles.cryptoAddressFieldLabel }}
            />
          )}
        </Box>
      </Box>
      {hasBonus && <BonusSlider hasBonus={hasBonus} />}
    </Box>
  );
};

export default CryptoCurrencyForm;
