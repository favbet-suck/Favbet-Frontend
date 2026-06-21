import { useMemo } from 'react';
import { BET_TYPES } from '../../../../constants';
import { getMultiSystemVariants } from '../../../../utils/getMultiSystemVariants';

type UseBetBidTypesProps = {
  elements: { fixed?: boolean }[];
  cardType: number;
  eventsCount: number;
  expressEventsCount: number;
  listOfVariants?: Array<number | string>;
};

export const useBetBidTypes = ({
  elements,
  cardType,
  eventsCount,
  expressEventsCount,
  listOfVariants
}: UseBetBidTypesProps) => {
  const fixedCount = useMemo(
    () => elements.filter(({ fixed }) => fixed).length,
    [elements]
  );

  return useMemo(() => {
    if (cardType === BET_TYPES.SYSTEM) {
      return [`${expressEventsCount}/${eventsCount}`];
    }
    if (cardType === BET_TYPES.MULTI_SYSTEM) {
      return getMultiSystemVariants(eventsCount, fixedCount, listOfVariants);
    }

    return [];
  }, [cardType, listOfVariants, eventsCount, expressEventsCount, fixedCount]);
};
