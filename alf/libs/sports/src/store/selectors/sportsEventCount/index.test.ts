import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockSportA } from '../../mocks/sport';
import { selectSportsEventCount } from './index';

describe('selectSportsEventCount', () => {
  it('should return 0 in no sports in the state', () => {
    const selector = selectSportsEventCount([MODE.PRE_MATCH, MODE.IN_PLAY], 10);

    const result = selector(MockStore);

    expect(result).toEqual(0);
  });

  it('should return the aggregated sum from sports', () => {
    const selector = selectSportsEventCount(
      [MODE.PRE_MATCH, MODE.IN_PLAY],
      MockSportA.sportId
    );

    const result = selector(MockStore);

    expect(result).toEqual(MockSportA.eventCount + MockSportA.eventCount);
  });
});
