import { isValidElement, ReactNode } from 'react';
import { useAccountStatuses } from '@namespace/user/src/store';
import { BonusHunterBlock } from './BonusHunterBlock';

export const BonusHunterWrapper = ({ children }: { children: ReactNode }) => {
  const { isBonusHunter } = useAccountStatuses();

  if (!isBonusHunter) {
    return isValidElement(children) ? children : <>{children}</>;
  }

  return <BonusHunterBlock />;
};
