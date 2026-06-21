import { useAccountStatuses } from '@namespace/user/src/store';
import { BonusesBlocked } from '../BonusesBlocked';

export const BonusHunterWrapper = ({ children }) => {
  const { isBonusHunter } = useAccountStatuses();

  if (!isBonusHunter) {
    return children;
  }

  return <BonusesBlocked />;
};
