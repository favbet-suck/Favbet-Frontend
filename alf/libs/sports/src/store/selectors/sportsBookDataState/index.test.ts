import { MockStore } from '../../mocks';
import type { SportsBook } from '../../types';
import { selectSportsBookDataState } from './index';

describe('selectSportsBookDataState', () => {
  it('should return undefined if no sports book data state', () => {
    const selector = selectSportsBookDataState();

    const result = selector({} as SportsBook);

    expect(result).toEqual(undefined);
  });

  it('should return sports book data state', () => {
    const selector = selectSportsBookDataState();

    const result = selector(MockStore);

    expect(result).toEqual(MockStore.sportDataState);
  });
});
