import { memo, useEffect, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { formatAmount, useSetJackpot } from '@namespace/games';
import { DEFAULT_PROVIDER_JP_REFETCH_DELAY_S } from '../../../../constants';
import { OdometerWrapper } from '../../../OdometerWrapper';
import { PROVIDER_CAROUSEL_JACKPOT_TICK_DELAY_MS } from '../../constants';

type JackpotTickValues = {
  initialValue: number;
  nextValue: number;
};

export const JackpotCounterItem = memo(
  ({ jackpotAmount }: { jackpotAmount: string }) => {
    const {
      casinoProviderJpRefetchDelayS = DEFAULT_PROVIDER_JP_REFETCH_DELAY_S
    } = useOtherSettings();
    const refetchDelayMs = casinoProviderJpRefetchDelayS * 1000;

    const [values, setValues] = useState<JackpotTickValues>({
      initialValue: 0,
      nextValue: 0
    });

    useEffect(() => {
      const currentWinAmount = Number(jackpotAmount);

      setValues((prevValues) => {
        // no initial state(first interval) or jackpot amount changed down(someone won) - tick this round from 99% to 100% of jackpot
        if (
          !prevValues.initialValue ||
          currentWinAmount < prevValues.nextValue
        ) {
          return {
            initialValue: currentWinAmount * 0.99,
            nextValue: currentWinAmount
          };
        }

        // regular update from prev value to next value
        return {
          initialValue: prevValues.nextValue,
          nextValue: currentWinAmount
        };
      });
    }, [jackpotAmount]);

    const { initialValue, nextValue } = values;

    const textRef = useSetJackpot({
      initialValue,
      formatTotal: formatAmount,
      step:
        (nextValue - initialValue) /
        (refetchDelayMs / PROVIDER_CAROUSEL_JACKPOT_TICK_DELAY_MS),
      delay: PROVIDER_CAROUSEL_JACKPOT_TICK_DELAY_MS,
      isSkipImmediateSetOnUpdate: true,
      isAddSpacesToJackpotAmount: false
    });

    return initialValue ? (
      <OdometerWrapper initialValue={initialValue} textRef={textRef} />
    ) : null;
  }
);
