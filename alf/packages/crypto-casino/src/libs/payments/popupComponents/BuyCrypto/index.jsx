import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { Loader } from '@namespace/common';
import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useExclusion } from '@namespace/responsible-gambling';
import { NoData } from '../../../../components/common/NoData';
import { PaymentsView } from '../PaymentsView';
import { BuyCryptoForm } from './BuyCryptoForm';

export const BuyCrypto = ({ currency, setRedirectUrl, method, ratesByEUR }) => {
  const { lobby } = useGeneralRoutes();
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  const { isUserSelfExcluded, isLoading } = useExclusion();

  if (isLoading) {
    return (
      <Box justify="center" align="center" flexGrow="1">
        <Loader />
      </Box>
    );
  }

  if (isUserSelfExcluded) {
    return (
      <NoData
        image="general/shield_exclamation"
        titleKey="web.deposit.blocked.selfexcluded.title"
        hintKey="web.deposit.blocked.selfexcluded.subtitle"
        buttonHint="web.deposit.blocked.selfexcluded.button"
        compensateHeight="b-spacing-xxxl"
        actionUrl={lobby}
      />
    );
  }

  return (
    <PaymentsView type={PAYMENT_TYPES.BUY_CRYPTO}>
      {activePaymentType === PAYMENT_TYPES.BUY_CRYPTO && (
        <BuyCryptoForm
          key={`${method}-${currency}`}
          currency={currency}
          setRedirectUrl={setRedirectUrl}
          method={method}
          ratesByEUR={ratesByEUR}
        />
      )}
    </PaymentsView>
  );
};
