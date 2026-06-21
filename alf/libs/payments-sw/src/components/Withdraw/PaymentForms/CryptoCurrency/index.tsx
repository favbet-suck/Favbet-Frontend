import { useState } from 'react';
import { Box } from '@alf/uikit';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TOKEN_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { useTokens } from '../../../../hooks';
import { useGetPaymentService } from '../../../../store';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { CryptoCurrencyWithdrawCard } from './CryptoCurrencyWithdrawCard';

export const CryptoCurrencyWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  ...props
}) => {
  const [activeCurrency, setActiveCurrency] = useState<null | string>(null);
  const toggleCurrency = (currency: string) => {
    setActiveCurrency(activeCurrency === currency ? null : currency);
  };
  const {
    currency: fiatCurrency,
    cryptoCurrencies = [],
    token
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { required: isTokenFlow } = token ?? {};
  const { onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    PAYMENT_TOKEN_TYPES.TOKEN_OBJECT
  );

  return (
    <PaymentFormWrapper
      isFullWidthMessage={true}
      customInfoMessage="web.personalOffice.balance.sw.withdraw.crypto_info"
    >
      <Box direction="column">
        {cryptoCurrencies.map((limits) => {
          const { name: currency } = limits;
          return (
            <CryptoCurrencyWithdrawCard
              key={`cryptoCurrency-${currency}`}
              currency={currency}
              fiatCurrency={fiatCurrency ?? ''}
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
