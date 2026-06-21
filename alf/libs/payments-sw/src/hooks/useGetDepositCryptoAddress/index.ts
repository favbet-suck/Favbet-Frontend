import { useEffect, useState } from 'react';
import { useUserStore } from '@namespace/user/src/store';
import { getDepositCryptoAddress } from '../../api/cryptocurrencies';
import { DepositCryptoAddress } from '../../api/cryptocurrencies/types';
import { STORE_PROPS, usePaymentsStore } from '../../store';

const { ACTIVE_SERVICE_ID } = STORE_PROPS;

export const useGetDepositCryptoAddress = (
  cryptoCurrency: string,
  fiatCurrency: string
) => {
  const userId = useUserStore('id');
  const serviceId = usePaymentsStore(ACTIVE_SERVICE_ID);
  const [address, setAddress] = useState<DepositCryptoAddress>(
    {} as DepositCryptoAddress
  );

  useEffect(() => {
    (async () => {
      const queryParams = {
        cryptoCurrency,
        fiatCurrency,
        userId,
        serviceId: serviceId as number
      };
      try {
        const addressResponse = await getDepositCryptoAddress(queryParams);
        setAddress(addressResponse || '');
      } catch (e) {
        console.error(e);
      }
    })();
  }, [cryptoCurrency, fiatCurrency, userId, serviceId, setAddress]);

  return address;
};
