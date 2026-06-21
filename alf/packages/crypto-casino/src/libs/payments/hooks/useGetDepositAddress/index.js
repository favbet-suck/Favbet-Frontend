import { useEffect, useState } from 'react';
import { PAYMENT_TYPES, useGetPaymentService } from '@namespace/payments-sw';
import { getDepositAddress } from '../../api';

export const useGetDepositAddress = () => {
  const {
    serviceId,
    currencyCode,
    activeNetwork = {}
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { network } = activeNetwork;

  const [address, setAddress] = useState('');
  const [isAddressLoading, setIsAddressLoading] = useState(false);
  const [tag, setTag] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    if (network && currencyCode && serviceId) {
      setAddress('');
      setTag('');
      setIsAddressLoading(true);

      getDepositAddress(
        {
          serviceId,
          network,
          currency: currencyCode
        },
        controller
      )
        .then((result) => {
          setAddress(result.address);
          setTag(result.tag);
        })
        .catch((e) => {
          if (e.name !== 'AbortError') {
            console.error(e);
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setIsAddressLoading(false);
          }
        });
    }

    return () => {
      controller.abort();
    };
  }, [network, currencyCode, serviceId]);

  return { depositAddress: address, tag, isAddressLoading };
};
