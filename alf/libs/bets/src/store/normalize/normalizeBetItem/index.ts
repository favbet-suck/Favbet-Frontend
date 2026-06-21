import { BET_RESULT_STATUS } from '../../../constants';
import { BetElement, BetItem } from '../../types';

const normalizePayBlockElements = (elements: BetElement[] = []) =>
  elements.map((element) => {
    return {
      ...element,
      carditemResult: BET_RESULT_STATUS.BLOCKED,
      carditemResultText: BET_RESULT_STATUS.BLOCKED
    };
  });

export const normalizeBetItem = (betItem: BetItem) => {
  const isPayBlock = Boolean(betItem?.payBlock);

  return {
    ...betItem,
    ...(isPayBlock
      ? {
          cardResult: BET_RESULT_STATUS.BLOCKED,
          cardResultText: BET_RESULT_STATUS.BLOCKED,
          cardSumWin: '0.00',
          elements: normalizePayBlockElements(betItem.elements)
        }
      : {})
  };
};
