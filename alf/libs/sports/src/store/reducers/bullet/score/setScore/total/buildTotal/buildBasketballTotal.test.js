import { RESULT_TYPE_IDS } from '../../../../../../../constants';
import { buildBasketballTotal } from './buildBasketballTotal';

describe('buildBasketballTotal: ', () => {
  it('should build total event result string for basketball with all quarters included', () => {
    const scores = {
      firstParticipantQ1Points: 25,
      secondParticipantQ1Points: 20,
      firstParticipantQ2Points: 30,
      secondParticipantQ2Points: 25,
      firstParticipantQ3Points: 15,
      secondParticipantQ3Points: 20,
      firstParticipantQ4Points: 25,
      secondParticipantQ4Points: 18,
      firstParticipantQ4ETPoints: 5,
      secondParticipantQ4ETPoints: 10,
      firstParticipantTotalPoints: 100,
      secondParticipantTotalPoints: 93
    };

    const byResultType = [
      { resultTypeId: RESULT_TYPE_IDS.QUARTER1 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER2 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER3 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER4 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER4_WITH_ET }
    ];

    const result = buildBasketballTotal(scores, byResultType);
    expect(result).toBe('100:93 (25:20,30:25,15:20,25:18,5:10)');
  });

  it('should build total event result string for basketball without ET quarter', () => {
    const scores = {
      firstParticipantQ1Points: 22,
      secondParticipantQ1Points: 18,
      firstParticipantQ2Points: 24,
      secondParticipantQ2Points: 22,
      firstParticipantQ3Points: 19,
      secondParticipantQ3Points: 21,
      firstParticipantQ4Points: 28,
      secondParticipantQ4Points: 27,
      firstParticipantQ4ETPoints: 0,
      secondParticipantQ4ETPoints: 0,
      firstParticipantTotalPoints: 93,
      secondParticipantTotalPoints: 88
    };

    const byResultType = [
      { resultTypeId: RESULT_TYPE_IDS.QUARTER1 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER2 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER3 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER4 }
    ];

    const result = buildBasketballTotal(scores, byResultType);
    expect(result).toBe('93:88 (22:18,24:22,19:21,28:27,0:0)');
  });

  it('should build total event result string for basketball with missing quarters', () => {
    const scores = {
      firstParticipantQ1Points: 20,
      secondParticipantQ1Points: 15,
      firstParticipantQ2Points: 0,
      secondParticipantQ2Points: 0,
      firstParticipantQ3Points: 0,
      secondParticipantQ3Points: 0,
      firstParticipantQ4Points: 25,
      secondParticipantQ4Points: 30,
      firstParticipantQ4ETPoints: 0,
      secondParticipantQ4ETPoints: 0,
      firstParticipantTotalPoints: 45,
      secondParticipantTotalPoints: 45
    };

    const byResultType = [
      { resultTypeId: RESULT_TYPE_IDS.QUARTER1 },
      { resultTypeId: RESULT_TYPE_IDS.QUARTER4 }
    ];

    const result = buildBasketballTotal(scores, byResultType);
    expect(result).toBe('45:45 (20:15,25:30,0:0)');
  });
});
