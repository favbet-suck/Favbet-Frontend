import { useEffect, useState } from 'react';
import { useAccountStatuses } from '@namespace/user/src/store';
import { getPayments } from '../../api/config';
import { Payments } from '../../api/config/types';

export const useGetPayments = (): Payments | null => {
  const { isNeedSetupLimits } = useAccountStatuses();
  const [payments, setPayments] = useState<Payments | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const response = await getPayments();

        setPayments(response || {});
      } catch (error) {
        console.error(error);
      }
    })();
  }, [isNeedSetupLimits]);

  return payments;
};
