import { isEmpty, shuffle } from 'lodash-es';
import { RealTimeWinItem } from '../../types';

export const mergeRealTimeWins = (
  winsArray: RealTimeWinItem[] = [],
  fakeWinsArray: RealTimeWinItem[] = []
) => {
  if (isEmpty(fakeWinsArray)) {
    return winsArray;
  }
  const combined = [...winsArray, ...fakeWinsArray];
  return shuffle(combined);
};
