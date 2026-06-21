import { useState } from 'react';
import { Box } from '@alf/uikit';
import {
  PAYMENT_TOKEN_TYPES,
  PAYMENT_TYPES,
  PaymentFormWrapper,
  useGetPaymentMethod,
  useTokens,
  type WithdrawPaymentFormProps
} from '@namespace/payments-sw';
import { CryptoCurrencyWithdrawCard } from '../../../CryptoCurrency/Withdraw/CryptoCurrencyWithdrawCard';

export const CryptoCurrencyWithdrawPaymentMethodForm = ({
  onWithdraw,
  ...props
}: WithdrawPaymentFormProps) => {
  const [activeCurrency, setActiveCurrency] = useState<null | string>(null);
  const toggleCurrency = (currency: string) => {
    setActiveCurrency(activeCurrency === currency ? null : currency);
  };
  const {
    currency: fiatCurrency,
    cryptoCurrencies = [],
    token
  } = useGetPaymentMethod(PAYMENT_TYPES.WITHDRAW);
  const { required: isTokenFlow } = token ?? {};
  const { onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    PAYMENT_TOKEN_TYPES.TOKEN_OBJECT
  );

  return (
    <PaymentFormWrapper
      isFullWidthMessage={true}
      haveServiceProperties={false}
      customInfoMessage="web.personalOffice.balance.sw.withdraw.crypto_info"
      infoMessageProps={{
        icon: null,
        breed: 'B'
      }}
    >
      <Box direction="column">
        {cryptoCurrencies.map((limits) => {
          const { name: currency } = limits;
          return (
            <CryptoCurrencyWithdrawCard
              key={`cryptoCurrency-${currency}`}
              currency={currency}
              fiatCurrency={fiatCurrency}
              onWithdraw={onWithdraw}
              handleExpand={() => toggleCurrency(currency)}
              active={activeCurrency === currency}
              limits={limits}
              onAddToken={onAddToken}
              isTokenFlow={isTokenFlow}
              {...props}
            />
          );
        })}
      </Box>
    </PaymentFormWrapper>
  );
};
