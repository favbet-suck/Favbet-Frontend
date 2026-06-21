import { useCallback, useEffect, useMemo, useState } from 'react';
import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { getAtw } from '../../api/getAtw';
import { FormMethods } from '../../types/formMethods';

export type AtwInfo = {
  atw: number;
  currency: string;
};

type ValidateAtwLimitParams = {
  amount: string | number;
  setError: FormMethods['setError'];
};

type UseAtwResult = {
  atwInfo: AtwInfo | null;
  isAtwReady: boolean;
  enabledWagerCounter: boolean;
  refetchAtw: () => Promise<void>;
  validateAtwLimit: (params: ValidateAtwLimitParams) => Promise<boolean>;
};

export const useAtw = (): UseAtwResult => {
  const otherSettings = useOtherSettings();
  const payments = get(otherSettings, 'payments', {});
  const { wagerCounter = {} } = payments;
  const { enabled: enabledWagerCounter = false } = wagerCounter;

  const [atwInfo, setAtwInfo] = useState<AtwInfo | null>(null);

  const isAtwReady = useMemo(() => {
    return (
      enabledWagerCounter &&
      typeof atwInfo?.atw === 'number' &&
      typeof atwInfo?.currency === 'string'
    );
  }, [enabledWagerCounter, atwInfo]);

  const loadAtw = async () => {
    if (!enabledWagerCounter) {
      return;
    }

    const [error, result] = await asyncAttempt(getAtw);
    if (error) {
      console.error(error);
    }

    setAtwInfo(result || null);
  };

  const validateAtwLimit = useCallback(
    async ({ amount, setError }: ValidateAtwLimitParams): Promise<boolean> => {
      const [error, freshAtw] = await asyncAttempt(getAtw);

      if (error || !freshAtw) {
        return true;
      }

      setAtwInfo(freshAtw);

      if (Number(amount) > freshAtw.atw) {
        setError('amount', {
          type: 'max',
          message: [
            'web.balance.withdrawal.atw.error',
            String(freshAtw.atw),
            freshAtw.currency
          ]
        });
        return false;
      }

      return true;
    },
    []
  );

  useEffect(() => {
    loadAtw();
  }, [enabledWagerCounter]);

  return {
    atwInfo,
    isAtwReady,
    enabledWagerCounter,
    refetchAtw: loadAtw,
    validateAtwLimit
  };
};
