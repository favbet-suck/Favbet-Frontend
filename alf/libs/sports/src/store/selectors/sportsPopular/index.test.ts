import { MockStore } from '../../mocks';
import { MockSportA } from '../../mocks/sport';
import type { ServiceId } from '../../types';
import { selectPopularSports } from './index';

describe('selectPopularSports', () => {
  it('should empty array if no sports in state', () => {
    const selector = selectPopularSports(2 as ServiceId);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return the popular sports', () => {
    const selector = selectPopularSports();

    const result = selector(MockStore);

    expect(result).toEqual([MockSportA]);
  });
});
