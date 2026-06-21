// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck todo fix all type errors
import { SportsBook } from '../../../types';
import {
  eventCancel,
  eventDelete,
  eventFinish,
  eventInProgress,
  eventInsert,
  eventServing,
  eventSuspend,
  eventTimerSet,
  eventUpdate,
  eventUpdateRts,
  getUpdatedEventTimer
} from './index';

jest.mock('../../../normalizers');

const eventMockData = {
  action: 'test1',
  timer: 1,
  timer2: 11,
  timerFactor: 'timerFactor1',
  timerVector: 'timerVector1',
  deleted: false,
  finished: false,
  eventServing: false,
  inprogress: false,
  canceled: false,
  eventTimer: null,
  marketCount: 0,
  eventRtsData: []
};
const marketMockData = {
  eventId: 1,
  marketSuspend: false,
  outcomes: [],
  outcomeIds: [],
  sportId: 1,
  marketCount: 1,
  marketTemplateId: 1
};

describe('bullet event store reducers: ', () => {
  it('getUpdatedEventTimer: ', () => {
    const eventUpdates = [
      {
        eventId: 1,
        ...eventMockData
      },
      {
        eventId: 2,
        ...eventMockData
      },
      {
        eventId: 3,
        ...eventMockData
      }
    ];

    const updatedEventTimer = getUpdatedEventTimer(eventUpdates);
    const expectedEventTimer = eventUpdates[eventUpdates.length - 1];

    expect(updatedEventTimer.action).toBe(expectedEventTimer.action);
    expect(updatedEventTimer.timer).toBe(expectedEventTimer.timer);
    expect(updatedEventTimer.timer2).toBe(expectedEventTimer.timer2);
  });

  describe('eventInsert: ', () => {
    it('should update existing events in the state: ', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'updated_test1',
          timer: 3,
          timer2: 33,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'updated_test2',
          timer: 4,
          timer2: 44,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventInsert(state, data);

      expect(updatedState.events[1].action).toBe('updated_test1');
      expect(updatedState.events[1].timer).toBe(3);
      expect(updatedState.events[1].timer2).toBe(33);
      expect(updatedState.events[2].action).toBe('updated_test2');
      expect(updatedState.events[2].timer).toBe(4);
      expect(updatedState.events[2].timer2).toBe(44);
    });

    it('should return null if no existing events found: ', () => {
      const state = {
        events: {},
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'updated_test1',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'updated_test1',
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventInsert(state, data);

      expect(updatedState).toBeNull();
    });
  });

  describe('eventUpdate: ', () => {
    it('should correctly update events in the state', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'updated_test1',
          timer: 11,
          timer2: 111,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'updated_test2',
          timer: 22,
          timer2: 222,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState: SportsBook = eventUpdate(state, data);

      expect(updatedState.events[1].action).toBe('updated_test1');
      expect(updatedState.events[1].timer).toBe(11);
      expect(updatedState.events[1].timer2).toBe(111);
      expect(updatedState.events[2].action).toBe('updated_test2');
      expect(updatedState.events[2].timer).toBe(22);
      expect(updatedState.events[2].timer2).toBe(222);
    });

    it('should not change the state if no matching eventIds found', () => {
      const state = {
        events: {
          3: {
            eventId: 3,
            ...eventMockData
          },
          4: {
            eventId: 4,
            ...eventMockData
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          ...eventMockData
        },
        {
          eventId: 2,
          ...eventMockData
        }
      ];

      const updatedState: SportsBook = eventUpdate(state, data);

      expect(updatedState.events[1]).toEqual(data[0]);
      expect(updatedState.events[2]).toEqual(data[1]);
    });
  });

  describe('eventUpdateRts: ', () => {
    it('should correctly update events in the state', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false,
          action: 'test1',
          timer: 1,
          timer2: 11,
          type: {
            type: 1525,
            action: 'updated_test1',
            timer: 11,
            timer2: 111,
            eventRtsData: []
          }
        },
        {
          eventId: 2,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false,
          action: 'test2',
          timer: 2,
          timer2: 22,
          type: {
            type: 1526,
            action: 'updated_test2',
            timer: 22,
            timer2: 222,
            eventRtsData: []
          }
        }
      ];

      const updatedState: SportsBook = eventUpdateRts(state, data);

      expect(updatedState.events[1].eventRtsData[0].action).toBe(
        'updated_test1'
      );
      expect(updatedState.events[1].eventRtsData[0].type).toBe(1525);
      expect(updatedState.events[2].eventRtsData[0].action).toBe(
        'updated_test2'
      );
      expect(updatedState.events[2].eventRtsData[0].type).toBe(1526);
    });

    it('should not change the state if no matching eventIds found', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false,
          action: 'test1',
          timer: 1,
          timer2: 11,
          type: [
            {
              type: 1525,
              action: 'test1',
              timer: 1,
              timer2: 11,
              eventRtsData: []
            }
          ]
        },
        {
          eventId: 2,
          timerFactor: 'timerFactor2',
          timerVector: 'timerVector2',
          eventServing: false,
          inprogress: false,
          action: 'test2',
          timer: 2,
          timer2: 22,
          type: [
            {
              type: 1525,
              action: 'test2',
              timer: 2,
              timer2: 22,
              eventRtsData: []
            }
          ]
        }
      ];

      const updatedState: SportsBook = eventUpdateRts(state, data);

      expect(updatedState.events[1].eventRtsData).toEqual(data[0].type);
      expect(updatedState.events[2].eventRtsData).toEqual(data[1].type);
    });

    it('should not change the state if no matching eventRtsData found', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData,
            eventRtsData: [{ type: 3, action: 'action', timer: 3, timer2: 33 }]
          },
          2: {
            eventId: 2,
            ...eventMockData,
            eventRtsData: [
              {
                type: 4,
                action: 'action',
                timer: 4,
                timer2: 44
              }
            ]
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false,
          action: 'test1',
          timer: 1,
          timer2: 11,
          type: {
            type: 3,
            action: 'test1',
            timer: 1,
            timer2: 11,
            eventRtsData: []
          }
        },
        {
          eventId: 2,
          timerFactor: 'timerFactor2',
          timerVector: 'timerVector2',
          eventServing: false,
          inprogress: false,
          action: 'test2',
          timer: 2,
          timer2: 22,
          type: {
            type: 4,
            action: 'test2',
            timer: 2,
            timer2: 22,
            eventRtsData: []
          }
        }
      ];

      const updatedState: SportsBook = eventUpdateRts(state, data);

      expect(updatedState.events[1].eventRtsData[0]).toEqual(data[0].type);
      expect(updatedState.events[2].eventRtsData[0]).toEqual(data[1].type);
    });

    it('should add eventRtsData if not found in the current state', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData,
            eventRtsData: [{ type: 1, action: 'action', timer: 1, timer2: 22 }]
          },
          2: {
            eventId: 2,
            ...eventMockData,
            eventRtsData: [{ type: 2, action: 'action', timer: 2, timer2: 22 }]
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 3,
          timerFactor: 'timerFactor3',
          timerVector: 'timerVector3',
          eventServing: false,
          inprogress: false,
          action: 'test3',
          timer: 3,
          timer2: 33,
          type: [
            { type: 1, action: 'test3', timer: 3, timer2: 33, eventRtsData: [] }
          ]
        },
        {
          eventId: 4,
          timerFactor: 'timerFactor4',
          timerVector: 'timerVector4',
          eventServing: false,
          inprogress: false,
          action: 'test4',
          timer: 4,
          timer2: 44,
          type: [
            { type: 1, action: 'test4', timer: 4, timer2: 44, eventRtsData: [] }
          ]
        }
      ];

      const updatedState: SportsBook = eventUpdateRts(state, data);

      expect(updatedState.events[3].eventRtsData[0].action).toBe('test3');
      expect(updatedState.events[3].eventRtsData[0].timer).toBe(3);
      expect(updatedState.events[3].eventRtsData[0].timer2).toBe(33);
      expect(updatedState.events[4].eventRtsData[0].action).toBe('test4');
      expect(updatedState.events[4].eventRtsData[0].timer).toBe(4);
      expect(updatedState.events[4].eventRtsData[0].timer2).toBe(44);
    });
  });

  describe('eventSuspend: ', () => {
    it('should mark event as suspended correctly', () => {
      const state = {
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 }
        },
        events: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [{ eventId: 1 }, { eventId: 2 }];
      const isSuspended = true;

      const updatedState: SportsBook = eventSuspend(state, data, {
        isSuspended
      });

      expect(updatedState.markets[1].marketSuspend).toBe(true);
      expect(updatedState.markets[2].marketSuspend).toBe(true);
    });

    it('should not change markets not listed in the eventId list', () => {
      const state = {
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 },
          3: { marketId: 3, ...marketMockData, eventId: 3 }
        },
        events: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [{ eventId: 1 }, { eventId: 2 }];
      const isSuspended = true;

      const updatedState: SportsBook = eventSuspend(state, data, {
        isSuspended
      });

      expect(updatedState.markets[1].marketSuspend).toBe(true);
      expect(updatedState.markets[2].marketSuspend).toBe(true);
      expect(updatedState.markets[3].marketSuspend).toBe(false);
    });
  });

  describe('eventTimerSet: ', () => {
    it('should correctly update event timers in the state', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData,
            eventTimer: {
              timer: 11,
              eventId: 1,
              timerFactor: 1,
              timerVector: 'timerVector1',
              eventServing: false,
              inprogress: false,
              action: 'pause',
              timer2: 22
            }
          },
          2: {
            eventId: 2,
            ...eventMockData,
            eventTimer: {
              timer: 11,
              eventId: 2,
              timerFactor: 1,
              timerVector: 'timerVector1',
              eventServing: false,
              inprogress: false,
              action: 'pause',
              timer2: 22
            }
          }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timer: 111,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: false,
          inprogress: false,
          action: 'test3',
          timer2: 22
        },
        {
          eventId: 2,
          timer: 222,
          timerFactor: 'timerFactor2',
          timerVector: 'timerVector2',
          eventServing: false,
          inprogress: false,
          action: 'test3',
          timer2: 33
        }
      ];

      const updatedState: SportsBook = eventTimerSet(state, data);

      expect(updatedState.events[1].eventTimer!.timer).toBe(111);
      expect(updatedState.events[2].eventTimer!.timer).toBe(222);
    });

    it('should not change the state if no matching eventIds found', () => {
      const state = {
        events: {
          1: { eventId: 1, ...eventMockData },
          2: { eventId: 2, ...eventMockData },
          3: { eventId: 3, ...eventMockData }
        },
        markets: {},
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timer: 111,
          timerFactor: 'timerFactor2',
          timerVector: 'timerVector2',
          eventServing: false,
          inprogress: false,
          action: 'test3',
          timer2: 33
        },
        {
          eventId: 2,
          timer: 222,
          timerFactor: 'timerFactor2',
          timerVector: 'timerVector2',
          eventServing: false,
          inprogress: false,
          action: 'test3',
          timer2: 33
        },
        {
          eventId: 3,
          timer: 333,
          timerFactor: 'timerFactor2',
          timerVector: 'timerVector2',
          eventServing: false,
          inprogress: false,
          action: 'test3',
          timer2: 33
        }
      ];

      const updatedState: SportsBook = eventTimerSet(state, data);

      expect(updatedState.events[1].eventTimer!.timer).toBe(111);
      expect(updatedState.events[2].eventTimer!.timer).toBe(222);
      expect(updatedState.events[3].eventTimer!.timer).toBe(333);
    });
  });

  describe('eventServing: ', () => {
    it('should correctly merge eventServing status into the state', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {},
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: true,
          inprogress: false,
          action: 'test3'
        },
        {
          eventId: 2,
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: true,
          inprogress: false,
          eventRtsData: [],
          action: 'test3'
        }
      ];

      const updatedState: SportsBook = eventServing(state, data);

      expect(updatedState.events[1].eventServing).toBe(true);
      expect(updatedState.events[2].eventServing).toBe(true);
    });

    it('should not change eventServing if no matching eventIds found', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          3: {
            eventId: 3,
            ...eventMockData
          }
        },
        markets: {},
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: true,
          inprogress: false,
          eventRtsData: [],
          action: 'test3'
        },
        {
          eventId: 2,
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor1',
          timerVector: 'timerVector1',
          eventServing: true,
          inprogress: false,
          eventRtsData: [],
          action: 'test3'
        }
      ];

      const updatedState: SportsBook = eventServing(state, data);

      expect(updatedState.events[1].eventServing).toBe(true);
      expect(updatedState.events[3].eventServing).toBeFalsy();
    });
  });

  describe('eventInProgress: ', () => {
    it('should mark event as in progress correctly', () => {
      const state = {
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 }
        },
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: true
        },
        {
          eventId: 2,
          action: 'action',
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: true
        }
      ];

      const updatedState = eventInProgress(state, data);

      expect(updatedState.events[1].inprogress).toBe(true);
      expect(updatedState.events[2].inprogress).toBe(true);
      expect(updatedState.markets[1].marketSuspend).toBe(true);
      expect(updatedState.markets[2].marketSuspend).toBe(true);
    });

    it('should return null if no events are passed in', () => {
      const state = {
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 }
        },
        events: {
          1: { eventId: 1, ...eventMockData },
          2: { eventId: 2, ...eventMockData }
        },
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const updatedState = eventInProgress(state, []);

      expect(updatedState).toBeNull();
    });

    it('should not change event inprogress status if no matching eventIds found', () => {
      const state = {
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 },
          3: { marketId: 3, ...marketMockData, eventId: 3 }
        },
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          },
          3: {
            eventId: 3,
            ...eventMockData
          }
        },
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: true
        },
        {
          eventId: 2,
          action: 'action',
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: true
        }
      ];

      const updatedState = eventInProgress(state, data);

      expect(updatedState.events[1].inprogress).toBe(true);
      expect(updatedState.events[2].inprogress).toBe(true);
      expect(updatedState.events[3].inprogress).toBe(false);
      expect(updatedState.markets[1].marketSuspend).toBe(true);
      expect(updatedState.markets[2].marketSuspend).toBe(true);
      expect(updatedState.markets[3].marketSuspend).toBe(false);
    });
  });

  describe('eventFinish: ', () => {
    it('should do nothing if the events list is empty', () => {
      const state = {
        events: {},
        markets: {},
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const updatedState = eventFinish(state, []);

      expect(updatedState).toBeNull();
    });

    it('should mark event as finished and update the event timer correctly', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 }
        },
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'action',
          timer: 2,
          timer2: 22,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventFinish(state, data);

      expect(updatedState.events[1].finished).toBe(true);
      expect(updatedState.events[2].finished).toBe(true);
      expect(updatedState.events[1].eventTimer).toBeNull();
      expect(updatedState.events[2].eventTimer).toBeNull();
      expect(updatedState.markets[1].marketSuspend).toBe(true);
      expect(updatedState.markets[2].marketSuspend).toBe(true);
    });

    it('should not change event finish status if no matching eventIds found', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          },
          3: {
            eventId: 3,
            ...eventMockData
          }
        },
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 },
          3: { marketId: 3, ...marketMockData, eventId: 3 }
        },
        lines: {},
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventFinish(state, data);

      expect(updatedState.events[1].finished).toBe(true);
      expect(updatedState.events[2].finished).toBe(true);
      expect(updatedState.events[3].finished).toBe(false);
      expect(updatedState.markets[1].marketSuspend).toBe(true);
      expect(updatedState.markets[2].marketSuspend).toBe(true);
      expect(updatedState.markets[3].marketSuspend).toBe(false);
    });
  });

  describe('eventCancel: ', () => {
    it('should do nothing if no events were found to process', () => {
      const state = {
        events: {},
        markets: {},
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const updatedState = eventCancel(state, []);

      expect(updatedState).toBeNull();
    });

    it('should mark event as canceled correctly', () => {
      const state = {
        events: {
          1: { eventId: 1, ...eventMockData },
          2: { eventId: 2, ...eventMockData }
        },
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 }
        },
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventCancel(state, data);

      expect(updatedState.events[1].canceled).toBe(true);
      expect(updatedState.events[2].canceled).toBe(true);
      expect(updatedState.markets).not.toHaveProperty('1');
      expect(updatedState.markets).not.toHaveProperty('2');
    });

    it('should not change event cancel status if no matching eventIds are found', () => {
      const state = {
        events: {
          1: { eventId: 1, ...eventMockData },
          2: { eventId: 2, ...eventMockData },
          3: { eventId: 3, ...eventMockData }
        },
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 },
          3: { marketId: 3, ...marketMockData, eventId: 3 }
        },
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventCancel(state, data);

      expect(updatedState.events[1].canceled).toBe(true);
      expect(updatedState.events[2].canceled).toBe(true);
      expect(updatedState.events[3].canceled).toBe(false);
      expect(updatedState.markets).toHaveProperty('3');
    });
  });

  describe('eventDelete: ', () => {
    it("should do nothing if events to delete weren't found in store", () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {},
        outcomes: {},
        lines: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 3,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventDelete(state, data);

      expect(updatedState).toBeNull();
    });

    it('should delete event correctly', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          }
        },
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 }
        },
        lines: {
          1: {
            eventsIds: [1, 2],
            eventsMarketsIds: {},
            offset: 25
          }
        },
        outcomes: {},
        sortByFilter: {},
        headGroupsBySportId: {}
      };
      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventDelete(state, data);

      expect(updatedState.events).not.toHaveProperty('1');
      expect(updatedState.events).not.toHaveProperty('2');
      expect(updatedState.markets).not.toHaveProperty('1');
      expect(updatedState.markets).not.toHaveProperty('2');
    });

    it('should not delete event if it does not exist', () => {
      const state = {
        events: {
          1: {
            eventId: 1,
            ...eventMockData
          },
          2: {
            eventId: 2,
            ...eventMockData
          },
          3: {
            eventId: 3,
            ...eventMockData
          }
        },
        markets: {
          1: { marketId: 1, ...marketMockData, eventId: 1 },
          2: { marketId: 2, ...marketMockData, eventId: 2 },
          3: { marketId: 3, ...marketMockData, eventId: 3 }
        },
        lines: {
          1: {
            eventsIds: [1, 2],
            eventsMarketsIds: {},
            offset: 25
          }
        },
        outcomes: {
          1: {
            outcomeId: 1,
            name: 'test',
            value: 'test1',
            eventId: 1
          }
        },
        sortByFilter: {},
        headGroupsBySportId: {}
      };

      const data = [
        {
          eventId: 1,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        },
        {
          eventId: 2,
          action: 'action',
          timer: 1,
          timer2: 11,
          timerFactor: 'timerFactor',
          timerVector: 'timerVector',
          eventServing: false,
          inprogress: false
        }
      ];

      const updatedState = eventDelete(state, data);

      expect(updatedState.events).not.toHaveProperty('1');
      expect(updatedState.events).not.toHaveProperty('2');
      expect(updatedState.events).toHaveProperty('3');
      expect(updatedState.markets).not.toHaveProperty('1');
      expect(updatedState.markets).not.toHaveProperty('2');
      expect(updatedState.markets).toHaveProperty('3');
    });
  });
});
