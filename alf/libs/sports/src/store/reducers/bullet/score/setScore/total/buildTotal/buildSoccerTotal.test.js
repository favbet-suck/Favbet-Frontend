import { RESULT_TYPE_IDS } from '../../../../../../../constants';
import { buildSoccerTotal } from './buildSoccerTotal';

describe('buildSoccerTotal: ', () => {
  it('should create event result total for regular time only', () => {
    const scores = {
      firstParticipantTotalPointsInFT: 1,
      secondParticipantTotalPointsInFT: 2,
      firstParticipantTotalPointsInST: 3,
      secondParticipantTotalPointsInST: 4,
      firstParticipantTotalPointsInET: 0,
      secondParticipantTotalPointsInET: 0,
      firstParticipantTotalPointsInET2: 0,
      secondParticipantTotalPointsInET2: 0,
      firstParticipantTotalPoints: 4,
      secondParticipantTotalPoints: 6,
      firstParticipantTotalPenaltyPoints: 0,
      secondParticipantTotalPenaltyPoints: 0
    };

    const byResultType = [
      { resultTypeId: RESULT_TYPE_IDS.HALF_1 },
      { resultTypeId: RESULT_TYPE_IDS.HALF_2 }
    ];

    const result = buildSoccerTotal(scores, byResultType);
    expect(result).toBe('4:6 (1:2,3:4) ');
  });

  it('should create event result total including extra time', () => {
    const scores = {
      firstParticipantTotalPointsInFT: 1,
      secondParticipantTotalPointsInFT: 2,
      firstParticipantTotalPointsInST: 3,
      secondParticipantTotalPointsInST: 4,
      firstParticipantTotalPointsInET: 2,
      secondParticipantTotalPointsInET: 2,
      firstParticipantTotalPointsInET2: 1,
      secondParticipantTotalPointsInET2: 1,
      firstParticipantTotalPoints: 7,
      secondParticipantTotalPoints: 9,
      firstParticipantTotalPenaltyPoints: 0,
      secondParticipantTotalPenaltyPoints: 0
    };

    const byResultType = [
      { resultTypeId: RESULT_TYPE_IDS.HALF_1 },
      { resultTypeId: RESULT_TYPE_IDS.HALF_2 },
      { resultTypeId: RESULT_TYPE_IDS.EXTRATIME_1 },
      { resultTypeId: RESULT_TYPE_IDS.EXTRATIME_2 }
    ];

    const result = buildSoccerTotal(scores, byResultType);
    expect(result).toBe('7:9 (1:2,3:4,2:2,1:1) ');
  });

  it('should create event result total including penalties', () => {
    const scores = {
      firstParticipantTotalPointsInFT: 1,
      secondParticipantTotalPointsInFT: 2,
      firstParticipantTotalPointsInST: 3,
      secondParticipantTotalPointsInST: 4,
      firstParticipantTotalPointsInET: 2,
      secondParticipantTotalPointsInET: 2,
      firstParticipantTotalPointsInET2: 1,
      secondParticipantTotalPointsInET2: 1,
      firstParticipantTotalPoints: 7,
      secondParticipantTotalPoints: 9,
      firstParticipantTotalPenaltyPoints: 4,
      secondParticipantTotalPenaltyPoints: 5
    };

    const byResultType = [
      { resultTypeId: RESULT_TYPE_IDS.HALF_1 },
      { resultTypeId: RESULT_TYPE_IDS.HALF_2 },
      { resultTypeId: RESULT_TYPE_IDS.EXTRATIME_1 },
      { resultTypeId: RESULT_TYPE_IDS.EXTRATIME_2 },
      { resultTypeId: RESULT_TYPE_IDS.PENALTIES }
    ];

    const result = buildSoccerTotal(scores, byResultType);
    expect(result).toBe('7:9 (1:2,3:4,2:2,1:1) 4:5');
  });

  it('should create event result total with penalties only', () => {
    const scores = {
      firstParticipantTotalPointsInFT: 1,
      secondParticipantTotalPointsInFT: 2,
      firstParticipantTotalPointsInST: 3,
      secondParticipantTotalPointsInST: 4,
      firstParticipantTotalPointsInET: 0,
      secondParticipantTotalPointsInET: 0,
      firstParticipantTotalPointsInET2: 0,
      secondParticipantTotalPointsInET2: 0,
      firstParticipantTotalPoints: 4,
      secondParticipantTotalPoints: 6,
      firstParticipantTotalPenaltyPoints: 4,
      secondParticipantTotalPenaltyPoints: 5
    };

    const byResultType = [{ resultTypeId: RESULT_TYPE_IDS.PENALTIES }];

    const result = buildSoccerTotal(scores, byResultType);
    expect(result).toBe('4:6 () 4:5');
  });
});
