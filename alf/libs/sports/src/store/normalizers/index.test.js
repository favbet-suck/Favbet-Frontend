import { normalizeEvents } from './index';

// todo add all tests
describe('sports: normilizers', () => {
  it('normalizeEvents', async () => {
    const events = [
      {
        eventId: 42,
        headMarkets: []
      }
    ];
    const result = normalizeEvents(events);
    const expected = {
      events: {
        42: {
          eventId: 42
        }
      },
      eventsIds: [42],
      markets: {},
      eventsMarketsIds: {
        42: []
      },
      outcomes: {}
    };

    expect(result).toEqual(expected);
  });
});
