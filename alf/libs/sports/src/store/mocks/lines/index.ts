import { MockEventA, MockEventB } from '../event';
import { MockMarketA } from '../market';

export const MockLinesState = {
  'popularBets-85': {
    eventsIds: [MockEventA.eventId, MockEventB.eventId],
    eventsMarketsIds: {
      [MockEventA.eventId]: [MockMarketA.marketId]
    },
    isCached: false,
    isAllEventsLoaded: false,
    offset: 5
  }
};
