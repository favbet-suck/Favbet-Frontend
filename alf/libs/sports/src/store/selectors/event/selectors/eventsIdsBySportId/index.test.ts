import { MockStore } from '../../../../mocks';
import { MockEventA, MockEventB } from '../../../../mocks/event';
import { MockSportA } from '../../../../mocks/sport';
import { selectEventsIdsBySportId } from './index';

describe('selectEventsIdsBySportId', () => {
  const lineKey = 'popularBets-85';

  it('should return empty map if lineKey not exists', () => {
    const selector = selectEventsIdsBySportId('test');

    const result = selector(MockStore);

    expect(result).toEqual({});
  });

  it('should return empty map if lineKey not exists', () => {
    const selector = selectEventsIdsBySportId(lineKey);

    const result = selector(MockStore);

    expect(result).toEqual({
      [MockSportA.sportId]: [[MockEventA.eventId, MockEventB.eventId]]
    });
  });
});
