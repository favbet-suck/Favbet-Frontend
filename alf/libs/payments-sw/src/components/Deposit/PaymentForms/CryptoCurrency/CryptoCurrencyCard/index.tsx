import { FC, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { PAYMENT_TYPES } from '../../../../../constants';
import { useGetDepositCryptoAddress } from '../../../../../hooks';
import { usePaymentMode } from '../../../../../hooks/usePaymentMode';
import {
  useGetPaymentMethod,
  useGetPaymentService
} from '../../../../../store';
import Form from './CryptoCurrencyForm';
import CryptoCurrencyInfo from './CryptoCurrencyInfo';
import CryptoCurrencyInfoMobile from './CryptoCurrencyInfoMobile';

import styles from './index.module.css';

type Limits = {
  minAmount?: number;
};

export type CryptoCurrencyCardProps = {
  currency: string;
  handleExpand: () => void;
  fiatCurrency: string;
  active: boolean;
  limits: Limits;
};

const CryptoCurrencyCard: FC<CryptoCurrencyCardProps> = ({
  currency,
  handleExpand,
  fiatCurrency,
  active,
  limits: { minAmount = 0 }
}) => {
  const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
  const { address, tag } = useGetDepositCryptoAddress(currency, fiatCurrency);
  const { isPaymentMethodMode } = usePaymentMode();

  const { hasBonus: hasPaymentServiceBonus } = useGetPaymentService(
    PAYMENT_TYPES.DEPOSIT
  );
  const { hasBonus: hasPaymentMethodBonus } = useGetPaymentMethod(
    PAYMENT_TYPES.DEPOSIT
  );

  const hasBonus = useMemo(
    () =>
      isPaymentMethodMode ? hasPaymentMethodBonus : hasPaymentServiceBonus,
    [hasPaymentMethodBonus, hasPaymentServiceBonus, isPaymentMethodMode]
  );

  const currencyInfo = useMemo(
    () => ({
      symbol: currency,
      minDeposit: Number(minAmount).toString(),
      fiatCurrency
    }),
    [currency, minAmount, fiatCurrency]
  );

  if (!address) {
    return null;
  }

  if (!isDesktop) {
    return (
      <Box
        direction="column"
        className={styles.card}
        data-role={`cryptoCurrency-${fiatCurrency}`}
      >
        <CryptoCurrencyInfoMobile
          currency={currencyInfo}
          onClick={handleExpand}
          className={styles.walletInfo}
        />
        {active && (
          <Form
            symbol={currency}
            address={address}
            tag={tag}
            hasBonus={hasBonus}
          />
        )}
        <Box align="center" justify="center" padding="xs">
          <Icon
            name={`icons/general/nav/${active ? 'arrow-up' : 'arrow-down'}`}
            color="po_txt_color_1"
            size="s"
            onClick={handleExpand}
          />
        </Box>
      </Box>
    );
  }

  return (
    <Box
      direction="column"
      className={styles.cardWrapper}
      data-role={`cryptoCurrency-${fiatCurrency}`}
    >
      <CryptoCurrencyInfo
        currency={currencyInfo}
        active={active}
        onClick={handleExpand}
        className={styles.walletInfo}
      />
      {active && (
        <Form
          symbol={currency}
          address={address}
          tag={tag}
          hasBonus={hasBonus}
        />
      )}
    </Box>
  );
};

export default CryptoCurrencyCard;
