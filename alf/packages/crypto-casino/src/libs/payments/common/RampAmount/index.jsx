import { useCallback, useEffect } from 'react';
import { isBoolean } from 'lodash-es';
import { AmountInputField } from '@namespace/forms';
import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useCheckFiatAmountLimits } from './hooks/useCheckFiatAmountLimits';

export const RampAmount = ({
  currencyFieldName,
  cryptoCurrencyFieldName,
  currencyAmountFieldName,
  setLoader = () => {},
  ...props
}) => {
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  const isToCrypto = activePaymentType === PAYMENT_TYPES.BUY_CRYPTO;
  const { fiatLimitsError, setFiatAmount, isLoadingLimits } =
    useCheckFiatAmountLimits(
      currencyFieldName,
      cryptoCurrencyFieldName,
      currencyAmountFieldName
    );

  useEffect(() => {
    if (isBoolean(isLoadingLimits)) {
      setLoader(isLoadingLimits);
    }
  }, [isLoadingLimits]);

  const handleBlur = useCallback(
    (e) => {
      if (isToCrypto) {
        setFiatAmount(e.target.value);
      }
    },
    [setFiatAmount, isToCrypto]
  );

  return (
    <AmountInputField
      customError={fiatLimitsError}
      handleBlur={handleBlur}
      keepError={true}
      {...props}
    />
  );
};
