import { useCallback, useMemo } from 'react';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { PAYMENT_TYPES } from '@namespace/payments-sw';
import {
  useSearchParams,
  useUrlParamManager,
  useURLParams
} from '@namespace/router';

export const usePaymentType = () => {
  const { tab } = useURLParams();
  const { setParam } = useUrlParamManager();
  const { [MODAL_QUERY_PARAMETER_NAME]: pageInModal } = useSearchParams();
  const isOpenedFromSearhParams = !!pageInModal;

  const handleTypeChange = useCallback(
    (newType) => {
      if (tab === newType) {
        return;
      }

      const typeParams = isOpenedFromSearhParams ? 'query' : 'hash';

      setParam('tab', newType, typeParams);
    },
    [tab, setParam, isOpenedFromSearhParams]
  );

  const type = useMemo(() => {
    const isValidType = Object.values(PAYMENT_TYPES).includes(tab);

    if (isValidType) {
      return tab;
    }

    return PAYMENT_TYPES.DEPOSIT;
  }, [tab]);

  return {
    type,
    handleTypeChange
  };
};
