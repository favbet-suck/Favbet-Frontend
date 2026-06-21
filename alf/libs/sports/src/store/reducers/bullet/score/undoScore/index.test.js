import { undoEventsScore } from './index';

describe('undoEventsScore: ', () => {
  it('should return the same state if event is not found', () => {
    const initialState = {
      events: {},
      prevLineScore: []
    };

    const result = undoEventsScore(initialState, { eventId: 1 });

    expect(result).toEqual(initialState);
  });

  it('should handle multiple events correctly', () => {
    const initialState = {
      events: {
        1: { eventId: 1, score: 10 },
        2: { eventId: 2, score: 20 }
      },
      prevLineScore: [
        { eventId: 1, score: 5 },
        { eventId: 2, score: 15 }
      ]
    };

    const result = undoEventsScore(initialState, [{ eventId: 1 }]);

    expect(result).toEqual({
      events: { 1: { eventId: 1, score: 5 }, 2: { eventId: 2, score: 20 } },
      prevLineScore: [{ eventId: 2, score: 15 }]
    });
  });
});
