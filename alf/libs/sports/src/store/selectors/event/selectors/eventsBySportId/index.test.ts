import { MockStore } from '../../../../mocks';
import { MockEventA, MockEventB } from '../../../../mocks/event';
import { MockSportA } from '../../../../mocks/sport';
import type { SportsBook } from '../../../../types';
import { selectEventsBySportId } from './index';

describe('selectEventsBySportId', () => {
  it('should return empty array if sport not exist', () => {
    const selector = selectEventsBySportId(10);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return empty array if event not exist', () => {
    const selector = selectEventsBySportId(10);

    const result = selector({
      events: {},
      sports: {}
    } as SportsBook);

    expect(result).toEqual([]);
  });

  it('should return events by sport id', () => {
    const selector = selectEventsBySportId(MockSportA.sportId);

    const result = selector(MockStore);

    expect(result).toEqual([MockEventA, MockEventB]);
  });
});
