import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useSearchParams } from '@namespace/router';

export const useIsRedirectedAfterMicrotransaction = () => {
  const { microtransaction_status: microtransactionStatus } = useSearchParams();
  const { payments = {} } = useOtherSettings();
  const { isMicrotransactionsEnabled } = payments;

  const isRedirectedAfterMicrotransaction = useMemo(() => {
    if (isMicrotransactionsEnabled && microtransactionStatus) {
      return true;
    }
    return false;
  }, [isMicrotransactionsEnabled, microtransactionStatus]);

  return { isRedirectedAfterMicrotransaction, microtransactionStatus };
};
