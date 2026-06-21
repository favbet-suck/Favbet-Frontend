import { PlainTimer } from '../../../../components/common/PlainTimer';
import { BonusDetailsTimer } from './components/BonusDetailsTimer';

export const BonusCountdownTimer = ({ isBonusCard = false, ...restProps }) => {
  return isBonusCard ? (
    <PlainTimer {...restProps} />
  ) : (
    <BonusDetailsTimer {...restProps} />
  );
};
