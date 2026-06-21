import { RESULT_TYPE_IDS } from '../../../../../../constants';
import { buildEventTotalResult, TOTAL_BUILDERS_BY_SPORT_ID } from './index';

describe('buildEventTotalResult: ', () => {
  it('should return formatted result for one of the sports', () => {
    const sportId = 1;
    const scores = {
      firstParticipantTotalPointsInFT: 2,
      secondParticipantTotalPointsInFT: 4
    };
    const byResultType = [{ resultTypeId: RESULT_TYPE_IDS.HALF_1 }];
    const resultTypeId = '3';

    const mockedBuildSoccerTotal = jest.spyOn(TOTAL_BUILDERS_BY_SPORT_ID, 1);

    buildEventTotalResult(scores, sportId, byResultType, resultTypeId);

    expect(mockedBuildSoccerTotal).toHaveBeenCalled();
  });

  it('should return null if sportId is not found', () => {
    const scores = { 5: 300 };
    const sportId = 3;
    const byResultType = {};
    const resultTypeId = '5';

    const result = buildEventTotalResult(
      scores,
      sportId,
      byResultType,
      resultTypeId
    );
    expect(result).toBeNull();
  });
});
