import { groupBy } from 'lodash-es';
import { updateScore } from './index';

describe('score utils: ', () => {
  describe('updateScore: ', () => {
    const mockUpdateScoreHandler = jest.fn((state) => {
      return state;
    });

    it('should return the initial state when no data is provided', () => {
      const initialState = {
        events: [],
        prevLineScore: {}
      };

      const newState = updateScore(initialState, [], mockUpdateScoreHandler);

      expect(newState).toEqual(initialState);
    });

    it('should call updateScoreHandler for each event data', () => {
      const initialState = {
        events: [],
        prevLineScore: {}
      };

      const eventData = [
        { eventId: 1, score: 10 },
        { eventId: 1, score: 15 }
      ];

      updateScore(initialState, eventData, mockUpdateScoreHandler);

      expect(mockUpdateScoreHandler).toHaveBeenCalledTimes(eventData.length);
    });

    it('should group data by eventId and process each group individually', () => {
      const initialState = {
        events: [],
        prevLineScore: {}
      };

      const eventData = [
        { eventId: 1, score: 10 },
        { eventId: 2, score: 20 },
        { eventId: 1, score: 15 }
      ];

      updateScore(initialState, eventData, mockUpdateScoreHandler);

      const groupedData = groupBy(eventData, 'eventId');

      for (const eventUpdates of Object.values(groupedData)) {
        for (const data of eventUpdates) {
          expect(mockUpdateScoreHandler).toHaveBeenCalledWith(
            expect.anything(),
            data
          );
        }
      }
    });
  });
});
