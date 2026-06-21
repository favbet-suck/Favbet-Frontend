import { buildVolleyballTotal } from './buildVolleyballTotal';

describe('buildVolleyballTotal: ', () => {
  it('should generate correct eventResultTotal for result type index 3', () => {
    const scores = {
      firstParticipantSet1Points: 25,
      secondParticipantSet1Points: 20,
      firstParticipantSet2Points: 22,
      secondParticipantSet2Points: 25,
      firstParticipantSet3Points: 18,
      secondParticipantSet3Points: 25,
      firstParticipantSet4Points: 0,
      secondParticipantSet4Points: 0,
      firstParticipantSet5Points: 0,
      secondParticipantSet5Points: 0,
      firstParticipantSet6Points: 0,
      secondParticipantSet6Points: 0,
      firstParticipantSet7Points: 0,
      secondParticipantSet7Points: 0,
      firstParticipantTotalPoints: 65,
      secondParticipantTotalPoints: 70
    };
    const byResultType = [
      { resultTypeId: '1' },
      { resultTypeId: '2' },
      { resultTypeId: '3' }
    ];
    const resultTypeId = '3';

    const result = buildVolleyballTotal(scores, byResultType, resultTypeId);
    expect(result).toBe('65:70 (25:20) ');
  });

  it('should generate correct eventResultTotal for result type index 2', () => {
    const scores = {
      firstParticipantSet1Points: 30,
      secondParticipantSet1Points: 28,
      firstParticipantSet2Points: 22,
      secondParticipantSet2Points: 25,
      firstParticipantSet3Points: 0,
      secondParticipantSet3Points: 0,
      firstParticipantSet4Points: 0,
      secondParticipantSet4Points: 0,
      firstParticipantSet5Points: 0,
      secondParticipantSet5Points: 0,
      firstParticipantSet6Points: 0,
      secondParticipantSet6Points: 0,
      firstParticipantSet7Points: 0,
      secondParticipantSet7Points: 0,
      firstParticipantTotalPoints: 52,
      secondParticipantTotalPoints: 53
    };
    const byResultType = [{ resultTypeId: '1' }, { resultTypeId: '2' }];
    const resultTypeId = '2';

    const result = buildVolleyballTotal(scores, byResultType, resultTypeId);
    expect(result).toBe('52:53 () ');
  });

  it('should generate correct eventResultTotal for result type index outside array', () => {
    const scores = {
      firstParticipantSet1Points: 25,
      secondParticipantSet1Points: 20,
      firstParticipantSet2Points: 25,
      secondParticipantSet2Points: 18,
      firstParticipantSet3Points: 25,
      secondParticipantSet3Points: 18,
      firstParticipantSet4Points: 0,
      secondParticipantSet4Points: 0,
      firstParticipantSet5Points: 0,
      secondParticipantSet5Points: 0,
      firstParticipantSet6Points: 0,
      secondParticipantSet6Points: 0,
      firstParticipantSet7Points: 0,
      secondParticipantSet7Points: 0,
      firstParticipantTotalPoints: 75,
      secondParticipantTotalPoints: 56
    };
    const byResultType = [{ resultTypeId: '1' }];
    const resultTypeId = '4';

    const result = buildVolleyballTotal(scores, byResultType, resultTypeId);
    expect(result).toBe('75:56 (25:20,25:18,25:18,0:0,0:0) ');
  });
});
