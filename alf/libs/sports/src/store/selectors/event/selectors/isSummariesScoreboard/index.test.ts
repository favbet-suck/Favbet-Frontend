import { getIsSummariesScoreboard } from '../../../../../utils/utils';
import { MockStore } from '../../../../mocks';
import { MockEventA } from '../../../../mocks/event';
import { selectIsSummariesScoreboard } from './index';

const summaryScoreboard = {
  isPlacesScoreboard: false,
  isSummariesScoreboard: false,
  isWinnerScoreboard: false
};

describe('selectIsSummariesScoreboard', () => {
  it('should return default summary scoreboard if event does exist in store', () => {
    const selector = selectIsSummariesScoreboard(10);

    const result = selector(MockStore);

    expect(result).toEqual(summaryScoreboard);
  });

  it('should return default summary scoreboard if event does not have scoreboard', () => {
    const selector = selectIsSummariesScoreboard(100);

    const result = selector({
      events: {
        100: {
          scoreboard: undefined
        }
      }
    });

    expect(result).toEqual(summaryScoreboard);
  });

  it('should return event scoreboard', () => {
    const selector = selectIsSummariesScoreboard(MockEventA.eventId);

    const result = selector(MockStore);

    expect(result).toEqual(getIsSummariesScoreboard(MockEventA.scoreboard));
  });
});
