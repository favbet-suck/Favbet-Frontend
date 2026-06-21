import { memo, type RefObject } from 'react';
import { useSetJackpot } from '../../../../../../hooks/useSetJackpot';
import { TotalJackpotType } from '../../../../../../types';
import { OdometerWrapper } from '../../common/OdometerWrapper';
import { JACKPOT_BANNER_UPDATE_INTERVAL } from '../../constants';
import { useGetIsJackpotCentsHidden } from '../../useGetIsJackpotCentsHidden';
import { formatTotal } from '../../useSetInHouseJackpot';

export const InHouseJackpotsTotalCounter = memo(
  ({
    totalJackpot,
    setIsOdometerReady
  }: {
    totalJackpot: TotalJackpotType;
    setIsOdometerReady: (v: boolean) => void;
  }) => {
    const isJackpotCentsHidden = useGetIsJackpotCentsHidden();
    const totalAmountTextRef: RefObject<HTMLSpanElement | null> = useSetJackpot(
      {
        initialValue:
          totalJackpot.maxValue < totalJackpot.convertedAmount
            ? totalJackpot.maxValue
            : totalJackpot.convertedAmount,
        step:
          totalJackpot.maxValue < totalJackpot.convertedAmount
            ? 0
            : (totalJackpot.maxValue - totalJackpot.convertedAmount) /
              ((totalJackpot.refreshRate ?? 1) /
                JACKPOT_BANNER_UPDATE_INTERVAL),
        delay: JACKPOT_BANNER_UPDATE_INTERVAL * 1000,
        maxValue: totalJackpot.maxValue,
        formatTotal,
        isSkipImmediateSetOnUpdate: true,
        isAddSpacesToJackpotAmount: false
      }
    );

    return (
      <OdometerWrapper
        initialValue={totalJackpot.convertedAmount}
        textRef={totalAmountTextRef}
        isCentsHidden={isJackpotCentsHidden}
        // need key for instant remount (without animation) in case with currency change
        key={`inHouseJackpotsTotalCounter-${totalJackpot.convertedCurrency}`}
        setIsOdometerReady={setIsOdometerReady}
      />
    );
  }
);
