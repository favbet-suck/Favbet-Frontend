import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { PaymentsView } from '../PaymentsView';
import { SellCryptoForm } from './SellCryptoForm';

export const SellCrypto = ({ currency, setRedirectUrl, method }) => {
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);

  return (
    <PaymentsView type={PAYMENT_TYPES.SELL_CRYPTO}>
      {activePaymentType === PAYMENT_TYPES.SELL_CRYPTO && (
        <SellCryptoForm
          key={`${method}-${currency}`}
          currency={currency}
          setRedirectUrl={setRedirectUrl}
          method={method}
        />
      )}
    </PaymentsView>
  );
};
