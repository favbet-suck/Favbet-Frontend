import { useState } from 'react';
import { Box } from '@alf/uikit';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentMethod } from '../../../../store';
import CryptoCurrencyCard from '../../PaymentForms/CryptoCurrency/CryptoCurrencyCard';

export const CryptoCurrency = () => {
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
