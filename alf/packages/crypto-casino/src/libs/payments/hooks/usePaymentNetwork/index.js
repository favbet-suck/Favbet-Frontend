import { useCallback, useMemo } from 'react';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '@namespace/payments-sw';

const { SET_ACTIVE_NETWORK } = paymentsActions;
const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

const createSelectOption = (title, value) => ({
  value,
  title
});

export const usePaymentNetwork = () => {
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { networks = [], activeNetwork = {} } =
    useGetPaymentService(activePaymentType);

  const networkOptions = useMemo(
    () =>
      networks.map(({ networkText, network }) =>
        createSelectOption(networkText, network)
      ),
    [networks]
  );

  const handleNetworkChange = useCallback(
    (value) => {
      const currentValue = value?.value || value;
      if (currentValue) {
        SET_ACTIVE_NETWORK({
          activeNetwork: currentValue,
          networks
        });
      }
    },
    [networks]
  );

  return {
    networkOptions,
    activeNetworkValue: activeNetwork.network,
    handleNetworkChange
  };
};
