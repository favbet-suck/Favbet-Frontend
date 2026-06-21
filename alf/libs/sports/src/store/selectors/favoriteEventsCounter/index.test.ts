import { MODE } from '../../../constants';
import { MockStore } from '../../mocks';
import { MockEventA } from '../../mocks/event';
import { MockSportA } from '../../mocks/sport';
import { selectFavoriteEventsCounter } from './index';

describe('selectFavoriteEventsCounter', () => {
  it('should return 0 if sport id does not exist in store', () => {
    const selector = selectFavoriteEventsCounter([MODE.PRE_MATCH], 111);

    const result = selector(MockStore);

    expect(result).toEqual(0);
  });

  it('should return 0 if serviceIds is empty or wrong', () => {
    const selector = selectFavoriteEventsCounter([], MockSportA.sportId);

    const result = selector(MockStore);

    expect(result).toEqual(0);
  });

  it('should return array of favorite events', () => {
    const selector = selectFavoriteEventsCounter(
      [MODE.PRE_MATCH],
      MockSportA.sportId
    );

    const result = selector(MockStore);

    expect(result).toEqual([MockEventA].length);
  });
});
