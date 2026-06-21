import { useState } from 'react';
import { Box } from '@alf/uikit';
import {
  PAYMENT_TYPES,
  PaymentFormWrapper,
  useGetPaymentMethod
} from '@namespace/payments-sw';
import CryptoCurrencyCard from '../../../CryptoCurrency/Deposit/CryptoCurrencyCard';

export const CryptoCurrencyPaymentMethodForm = () => {
  const { currency: fiatCurrency, cryptoCurrencies = [] } = useGetPaymentMethod(
    PAYMENT_TYPES.DEPOSIT
  );
  const [activeCurrency, setActiveCurrency] = useState<string | null>(null);
  const toggleCurrency = (currency: string) => {
    setActiveCurrency(activeCurrency === currency ? null : currency);
  };

  return (
    <PaymentFormWrapper
      isFullWidthMessage={true}
      customInfoMessage="web.personalOffice.balance.sw.deposit.crypto_info"
      isCrypto={true}
      haveServiceProperties={false}
      infoMessageProps={{
        icon: null,
        breed: 'B'
      }}
    >
      <Box direction="column">
        {cryptoCurrencies.map((limits) => {
          const { name: currency } = limits;
          return (
            <CryptoCurrencyCard
              key={`cryptoCurrency-${currency}`}
              currency={currency}
              fiatCurrency={fiatCurrency as string}
              handleExpand={() => toggleCurrency(currency)}
              active={activeCurrency === currency}
              limits={limits}
            />
          );
        })}
      </Box>
    </PaymentFormWrapper>
  );
};
