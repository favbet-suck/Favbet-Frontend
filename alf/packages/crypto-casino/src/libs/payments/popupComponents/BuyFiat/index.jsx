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
import { useIsFiatMethodsAllowed } from '../../hooks';
import { PaymentsView } from '../PaymentsView';
import { BuyFiatForm } from './BuyFiatForm';

export const BuyFiat = ({ method, currency, setRedirectUrl, ratesByEUR }) => {
  const { lobby } = useGeneralRoutes();
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  const { isUserSelfExcluded, isLoading } = useExclusion();
  const { isAllPaymentMethodsEmpty } = useIsFiatMethodsAllowed(
    PAYMENT_TYPES.DEPOSIT_FIAT
  );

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
    <PaymentsView
      type={PAYMENT_TYPES.DEPOSIT_FIAT}
      isAllPaymentMethodsEmpty={isAllPaymentMethodsEmpty}
    >
      {activePaymentType === PAYMENT_TYPES.DEPOSIT_FIAT && (
        <BuyFiatForm
          ratesByEUR={ratesByEUR}
          key={`${method}`}
          method={method}
          currency={currency}
          setRedirectUrl={setRedirectUrl}
        />
      )}
    </PaymentsView>
  );
};
