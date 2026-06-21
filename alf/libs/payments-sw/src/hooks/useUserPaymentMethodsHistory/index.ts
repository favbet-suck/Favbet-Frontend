import { useMemo } from 'react';
import { MOBILE_MONEY_KYIVSTAR_SERVICE_ID } from '../../constants';
import { useGetUsedSIDList } from '../useGetUsedSIDList';
import { usePSDescriptions } from '../usePSDescriptions';

// we can have 2 identical payment systems (apple pay for example ['10124', '10214']),
// but they have different IDs, and so that we do not have 2 identical "Apple pay" labels displayed in select,
// we group the IDs into an array and get information on two IDs at once
export const useUserPaymentMethodsHistory = () => {
  const list = useGetUsedSIDList();
  const psDescriptionList = usePSDescriptions();

  return useMemo(() => {
    const groups: Record<string, string[]> = {};

    list
      .filter((serviceId) => serviceId !== MOBILE_MONEY_KYIVSTAR_SERVICE_ID)
      .forEach((serviceId) => {
        const label = psDescriptionList[serviceId]?.name || '';

        if (!groups[label]) {
          groups[label] = [];
        }
        groups[label].push(String(serviceId));
      });

    return Object.entries(groups).map(([label, ids]) => ({
      label,
      value: ids.join(',')
    }));
  }, [list, psDescriptionList]);
};
