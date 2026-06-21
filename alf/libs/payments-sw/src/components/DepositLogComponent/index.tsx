import { ReactElement, useEffect } from 'react';
import { DEPOSIT_STATUSES } from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import { useLogDepositAnalytics } from '../../hooks/useLogDepositAnalytics';

type DepositLogComponentProps = {
  id: number | string;
};

type DepositConfig = {
  isSuccessPage?: boolean;
};

export const DepositLogComponent = ({
  id
}: DepositLogComponentProps): ReactElement | null => {
  const logDepositAnalytics = useLogDepositAnalytics();

  const { config = {} }: { config?: DepositConfig } = useConfig(id);
  const { isSuccessPage = true } = config;

  useEffect(() => {
    logDepositAnalytics({
      depositStatus: DEPOSIT_STATUSES.COMPLETED,
      isSuccessPage
    });
  }, [isSuccessPage, logDepositAnalytics]);

  return null;
};
