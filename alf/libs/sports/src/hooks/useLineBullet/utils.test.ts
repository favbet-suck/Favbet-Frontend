import type { Event } from '../../store/types';
import { buildLineRequest } from './utils';

describe('buildLineRequest', () => {
  const MODE = {
    PRE_MATCH: 0,
    IN_PLAY: 1
  };

  it('should build request for pre-match events only', () => {
    const events = [
      { eventId: 1, serviceId: MODE.PRE_MATCH },
      { eventId: 2, serviceId: MODE.PRE_MATCH }
    ] as Event[];

    const liveHash = 'liveHashSample';
    const hash = 'hashSample';
    const allMarketsByEventIds = {
      1: [101],
      2: [102]
    };

    const result = buildLineRequest({
      events,
      liveHash,
      hash,
      allMarketsByEventIds
    });

    expect(result).toEqual({
      subscribe_multiline: [
        {
          hashSample: {
            '1': {
              markets: {
                id: ['101']
              },
              result: {}
            }
          }
        }
      ]
    });
  });

  it('should build request for live events only', () => {
    const events = [
      { eventId: 1, serviceId: MODE.IN_PLAY },
      { eventId: 2, serviceId: MODE.IN_PLAY }
    ] as Event[];
    const liveHash = 'liveHashSample';
    const hash = 'hashSample';
    const allMarketsByEventIds = {
      1: [201],
      2: [202]
    };

    const result = buildLineRequest({
      events,
      liveHash,
      hash,
      allMarketsByEventIds
    });

    expect(result).toEqual({
      subscribe_multiline: [
        {
          liveHashSample: {
            '1': {
              markets: {
                id: ['201']
              },
              result: {}
            }
          }
        }
      ]
    });
  });

  it('should build requests for both pre-match and live events', () => {
    const events = [
      { eventId: 1, serviceId: MODE.PRE_MATCH },
      { eventId: 2, serviceId: MODE.IN_PLAY }
    ] as Event[];
    const liveHash = 'liveHashSample';
    const hash = 'hashSample';
    const allMarketsByEventIds = {
      1: [101],
      2: [201]
    };
    const result = buildLineRequest({
      events,
      liveHash,
      hash,
      allMarketsByEventIds
    });

    expect(result).toEqual({
      subscribe_multiline: [
        {
          liveHashSample: {
            '1': {
              markets: {
                id: ['101']
              },
              result: {}
            }
          }
        }
      ]
    });
  });

  it('should return an empty subscribe_multiline array when there are no events', () => {
    const liveHash = 'liveHashSample';
    const hash = 'hashSample';
    const allMarketsByEventIds = {};

    const result = buildLineRequest({
      events: [],
      liveHash,
      hash,
      allMarketsByEventIds
    });

    expect(result).toEqual({
      subscribe_multiline: []
    });
  });
});
