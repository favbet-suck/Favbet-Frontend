import { MockStore } from '../../mocks';
import { MockEventA, MockEventB } from '../../mocks/event';
import { selectEventsByLineKey } from './index';

describe('selectEventsByLineKey', () => {
  it('should return empty array when line key does not exist in store', () => {
    const selector = selectEventsByLineKey('test', true);

    const result = selector(MockStore);

    expect(result).toEqual([]);
  });

  it('should return events with only ids params', () => {
    const selector = selectEventsByLineKey('popularBets-85', true);

    const result = selector(MockStore);

    expect(result).toEqual([MockEventA.eventId, MockEventB.eventId]);
  });

  it('should return events data', () => {
    const selector = selectEventsByLineKey('popularBets-85', false);

    const result = selector(MockStore);

    expect(result).toEqual([MockEventA, MockEventB]);
  });
});
