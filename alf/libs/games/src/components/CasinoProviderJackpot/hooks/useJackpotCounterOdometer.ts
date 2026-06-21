import { useGetProviderJackpotCoef, useSetJackpot } from '../../../hooks';
import { formatAmount } from '../../../utils';
import { getProviderJackpotTimeout } from '../helpers';

export const useJackpotCounterOdometer = ({
  jackpotIdentifier,
  jackpotValue
}: {
  jackpotIdentifier: string;
  jackpotValue: string;
}) => {
  const jackpotCoef = useGetProviderJackpotCoef(jackpotIdentifier);
  const preparedJackpotCoef = jackpotCoef / 2.5;
  const delay = getProviderJackpotTimeout();

  const odometerTextRef = useSetJackpot({
    initialValue: Number(jackpotValue),
    formatTotal: formatAmount,
    step: 0.03 * preparedJackpotCoef,
    delay,
    isSkipImmediateSetOnUpdate: true,
    isAddSpacesToJackpotAmount: false
  });

  return odometerTextRef;
};
