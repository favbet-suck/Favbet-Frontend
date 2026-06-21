// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck todo fix all type errors
import { SportsBook } from '../../../types';
import {
  marketDelete,
  marketInsert,
  marketSuspend,
  marketUpdate,
  outcomesUpdate
} from './index';

describe('bullet market store reducers: ', () => {
  describe('outcomesUpdate function: ', () => {
    it('should return updated state with updated outcomes', () => {
      const initialState = {
        outcomes: {
          1: { outcomeId: 1, value: 'A', eventId: 1, name: 'test' },
          2: { outcomeId: 2, value: 'B', eventId: 2, name: 'test' }
        },
        events: {},
        markets: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          outcomes: [
            { outcomeId: 1, value: 'C', eventId: 1, name: 'test' },
            { outcomeId: 2, value: 'D', eventId: 2, name: 'test' }
          ]
        }
      ];

      const updatedState: Pick<SportsBook, 'outcomes'> = outcomesUpdate(
        initialState,
        data
      );

      expect(updatedState.outcomes[1].value).toBe('C');
      expect(updatedState.outcomes[2].value).toBe('D');
    });

    it('should return updated state without state outcome', () => {
      const initialState = {
        outcomes: {
          1: { outcomeId: 1, value: 'A', eventId: 1, name: 'test' },
          2: { outcomeId: 2, value: 'B', eventId: 2, name: 'test' }
        },
        events: {},
        markets: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          outcomes: [
            { outcomeId: 3, value: 'C', eventId: 1, name: 'test' },
            { outcomeId: 2, value: 'D', eventId: 2, name: 'test' }
          ]
        }
      ];

      const updatedState: SportsBook = outcomesUpdate(initialState, data);

      expect(updatedState.outcomes[1].value).toBe('A');
      expect(updatedState.outcomes[2].value).toBe('D');
    });
  });

  describe('marketInsert', () => {
    const state = {
      lines: {
        1: {
          eventsIds: [1, 2],
          eventsMarketsIds: {
            1: [101]
          },
          offset: 0,
          restData: 'sampleRestData'
        }
      },
      events: {},
      markets: {},
      outcomes: {},
      headGroupsBySportId: {
        1: {
          100: true
        }
      },
      sortByFilter: {}
    };

    const market1 = {
      eventId: 1,
      marketId: 201,
      outcomes: [
        { outcomeId: 301, eventId: 1, name: 'Outcome 1', value: 'test1' },
        { outcomeId: 302, eventId: 1, name: 'Outcome 2', value: 'test2' }
      ],
      sportId: 1,
      marketTemplateId: 100,
      marketSuspend: false,
      outcomeIds: [301, 302],
      marketCount: 0
    };
    const market2 = {
      eventId: 2,
      marketId: 202,
      outcomes: [
        { outcomeId: 303, eventId: 2, name: 'Outcome 3', value: 'test3' }
      ],
      sportId: 1,
      marketTemplateId: 101,
      marketSuspend: false,
      outcomeIds: [303],
      marketCount: 0
    };

    it('should correctly update the state without eventIds', () => {
      const stateWithoutEventIds = {
        ...state,
        lines: {
          1: {
            eventsIds: [2],
            eventsMarketsIds: {
              1: [101]
            },
            offset: 0
          }
        }
      };
      const newState: SportsBook = marketInsert(stateWithoutEventIds, [
        market1,
        market2
      ]);

      expect(newState.markets[201].outcomeIds).toEqual([301, 302]);
      expect(newState.outcomes[301].name).toEqual('Outcome 1');
      expect(newState.lines[1].eventsMarketsIds).toEqual({
        1: [101],
        2: []
      });
    });

    it('should correctly update the state with new markets', () => {
      const newState: SportsBook = marketInsert(state, [market1, market2]);

      expect(newState.markets[201].outcomeIds).toEqual([301, 302]);
      expect(newState.outcomes[301].name).toEqual('Outcome 1');
      expect(newState.lines[1].eventsMarketsIds).toEqual({
        1: [101, 201],
        2: []
      });
    });

    it('should not update the state if there are no new markets', () => {
      const update = marketInsert(state);

      expect(update).toBeNull();
    });

    it('should handle outcomes correctly', () => {
      const newState: SportsBook = marketInsert(state, [market1]);

      expect(newState.outcomes).toHaveProperty('301');
      expect(newState.outcomes).toHaveProperty('302');
      expect(newState.outcomes[301].name).toBe('Outcome 1');
    });
  });

  describe('marketUpdate', () => {
    it('should update the state with new markets and outcomes', () => {
      const initialState = {
        markets: {},
        outcomes: {},
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const markets = [
        {
          marketId: 1,
          eventId: 1,
          outcomes: [
            { outcomeId: 1, value: 'A', eventId: 1, name: 'test' },
            { outcomeId: 2, value: 'B', eventId: 1, name: 'test' }
          ],
          marketSuspend: false,
          outcomeIds: [1, 2],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 2
        }
      ];
      const newState: SportsBook = marketUpdate(initialState, markets);

      expect(newState.markets[1].eventId).toEqual(1);
      expect(newState.markets[1].marketId).toEqual(1);
      expect(newState.markets[1].outcomeIds).toEqual([1, 2]);
      expect(newState.outcomes[1].outcomeId).toEqual(1);
      expect(newState.outcomes[2].outcomeId).toEqual(2);
    });

    it('should merge state with existing market and outcomes', () => {
      const initialState = {
        markets: {
          1: {
            marketId: 1,
            outcomeIds: [1],
            marketSuspend: false,
            eventId: 1,
            outcomes: [],
            sportId: 1,
            marketTemplateId: 1,
            marketCount: 1
          }
        },
        outcomes: {
          1: { outcomeId: 1, eventId: 1, name: 'Outcome 1', value: 'test1' }
        },
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const markets = [
        {
          marketId: 1,
          eventId: 1,
          outcomes: [
            {
              outcomeId: 1,
              eventId: 1,
              name: 'Updated Outcome 1',
              value: 'test1'
            }
          ],
          marketSuspend: false,
          outcomeIds: [1],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 0
        }
      ];
      const newState: SportsBook = marketUpdate(initialState, markets);

      expect(newState.markets[1].eventId).toEqual(1);
      expect(newState.markets[1].marketId).toEqual(1);
      expect(newState.markets[1].outcomeIds).toEqual([1]);
      expect(newState.outcomes[1].outcomeId).toEqual(1);
      expect(newState.outcomes[1].name).toEqual('Updated Outcome 1');
    });

    it('should handle empty markets array', () => {
      const initialState = {
        markets: {},
        outcomes: {},
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const update = marketUpdate(initialState, []);
      expect(update).toBeNull();
    });
  });

  describe('marketDelete', () => {
    let initialState: SportsBook;

    beforeEach(() => {
      initialState = {
        markets: {
          1: {
            marketId: 1,
            marketSuspend: false,
            eventId: 1,
            outcomes: [],
            sportId: 1,
            marketTemplateId: 1,
            marketCount: 1,
            outcomeIds: [101, 102]
          },
          2: {
            marketId: 2,
            marketSuspend: false,
            eventId: 1,
            outcomes: [],
            sportId: 1,
            marketTemplateId: 1,
            marketCount: 1,
            outcomeIds: [201, 202]
          }
        },
        lines: {
          1: {
            eventsMarketsIds: { 1: [1, 2], 2: [2] },
            eventsIds: [],
            offset: 0
          },
          2: {
            eventsMarketsIds: { 1: [1], 2: [2, 3] },
            eventsIds: [],
            offset: 0
          }
        },
        outcomes: {},
        events: {
          1: {
            eventId: 1,
            marketCount: 3,
            action: 'test1',
            timer: 1,
            timer2: 11,
            deleted: false,
            finished: false,
            eventServing: false,
            inprogress: false,
            canceled: false,
            eventTimer: null,
            eventRtsData: []
          },
          2: {
            eventId: 2,
            marketCount: 2,
            action: 'test1',
            timer: 1,
            timer2: 11,
            deleted: false,
            finished: false,
            eventServing: false,
            inprogress: false,
            canceled: false,
            eventTimer: null,
            eventRtsData: []
          }
        },
        sortByFilter: {},
        headGroupsBySportId: {}
      };
    });

    it('should delete markets and outcomes correctly', () => {
      const marketsToDelete = [
        {
          marketId: 1,
          marketSuspend: false,
          eventId: 1,
          outcomes: [],
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        },
        {
          marketId: 2,
          marketSuspend: false,
          eventId: 2,
          outcomes: [],
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      ];

      const newState = marketDelete(initialState, marketsToDelete);

      expect(newState.markets).toEqual({});
      expect(newState.lines).toEqual({
        1: { eventsMarketsIds: { 1: [2], 2: [] }, eventsIds: [], offset: 0 },
        2: { eventsMarketsIds: { 1: [], 2: [3] }, eventsIds: [], offset: 0 }
      });
      expect(newState.events).toEqual({
        1: {
          eventId: 1,
          marketCount: 2,
          action: 'test1',
          timer: 1,
          timer2: 11,
          deleted: false,
          finished: false,
          eventServing: false,
          inprogress: false,
          canceled: false,
          eventTimer: null,
          eventRtsData: []
        },
        2: {
          eventId: 2,
          marketCount: 1,
          action: 'test1',
          timer: 1,
          timer2: 11,
          deleted: false,
          finished: false,
          eventServing: false,
          inprogress: false,
          canceled: false,
          eventTimer: null,
          eventRtsData: []
        }
      });
    });

    it('should return null when markets to delete is empty', () => {
      const newState = marketDelete(initialState, []);

      expect(newState).toBeNull();
    });

    // todo it still subtracts marketCount if markets weren't found. Investigate and find the correct behavior
    it('should handle non-existent markets', () => {
      const marketsToDelete = [
        {
          marketId: 3,
          marketSuspend: false,
          eventId: 1,
          outcomes: [],
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      ];
      const expectedUpdate = structuredClone(initialState);
      expectedUpdate.events[1].marketCount -= 1;
      delete expectedUpdate.headGroupsBySportId;
      delete expectedUpdate.sortByFilter;

      const update = marketDelete(initialState, marketsToDelete);

      expect(update).toEqual(expectedUpdate);
    });
  });

  describe('marketSuspend', () => {
    it('should update market suspend status correctly when isSuspended is true', () => {
      const state = {
        markets: {
          1: {
            marketId: 1,
            marketSuspend: false,
            eventId: 1,
            outcomes: [],
            outcomeId: 1,
            outcomeIds: [],
            sportId: 1,
            marketTemplateId: 1,
            marketCount: 1
          }
        },
        outcomes: {},
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const data = [
        {
          marketId: 1,
          eventId: 1,
          marketSuspend: false,
          outcomes: [],
          outcomeId: 1,
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      ];

      const newState = marketSuspend(state, data, { isSuspended: true });

      expect(newState.markets).toEqual({
        1: {
          marketId: 1,
          eventId: 1,
          marketSuspend: true,
          outcomes: [],
          outcomeId: 1,
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      });
    });

    it('should update market suspend status correctly when isSuspended is false', () => {
      const state = {
        markets: {
          1: {
            marketId: 1,
            marketSuspend: true,
            eventId: 1,
            outcomes: [],
            outcomeIds: [],
            outcomeId: 1,
            sportId: 1,
            marketTemplateId: 1,
            marketCount: 1
          }
        },
        outcomes: {},
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const data = [
        {
          marketId: 1,
          eventId: 1,
          marketSuspend: false,
          outcomes: [],
          outcomeId: 1,
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      ];

      const newState = marketSuspend(state, data, { isSuspended: false });

      expect(newState.markets).toEqual({
        1: {
          marketId: 1,
          eventId: 1,
          marketSuspend: false,
          outcomes: [],
          outcomeId: 1,
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      });
    });

    it('should preserve market suspend status if marketId is not in data', () => {
      const state = {
        markets: {
          1: {
            marketId: 1,
            marketSuspend: false,
            eventId: 1,
            outcomes: [],
            outcomeIds: [],
            outcomeId: 1,
            sportId: 1,
            marketTemplateId: 1,
            marketCount: 1
          }
        },
        outcomes: {},
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const data = [
        {
          marketId: 2,
          eventId: 1,
          marketSuspend: false,
          outcomes: [],
          outcomeId: 1,
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        }
      ];

      const newState = marketSuspend(state, data, { isSuspended: true });

      expect(newState.markets).toEqual({
        1: {
          marketId: 1,
          marketSuspend: false,
          eventId: 1,
          outcomes: [],
          outcomeId: 1,
          outcomeIds: [],
          sportId: 1,
          marketTemplateId: 1,
          marketCount: 1
        },
        2: {
          marketId: 2,
          marketSuspend: true
        }
      });
    });

    it('should handle empty state and data', () => {
      const state = {
        markets: {},
        outcomes: {},
        events: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const newState = marketSuspend(state, [], { isSuspended: false });

      expect(newState.markets).toEqual({});
    });
  });
});
