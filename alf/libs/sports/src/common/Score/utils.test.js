import { EVENT_RESULT_PENALTY } from './constants';
import { calculateFormattedPenaltyScore } from './utils';

const mockCommonScoreData = { type: 'common', scores: ['0', '0'] };
const mockPenaltyScore = [{ type: 'penalty', scores: ['1', '2'] }];
const mockTotalPenaltyScore = { firstTeamResult: 3, secondTeamResult: 4 };
const mockByResultType = [{}];
const mockSportId = 1;

describe('calculateFormattedPenaltyScore', () => {
  it('should return only commonScoreTotalData when penalty and short version', () => {
    const result = calculateFormattedPenaltyScore({
      eventResultId: EVENT_RESULT_PENALTY,
      isShortVersion: true,
      commonScoreTotalData: mockCommonScoreData,
      totalPenaltyScore: mockTotalPenaltyScore,
      penaltyScore: mockPenaltyScore,
      byResultType: mockByResultType,
      sportId: mockSportId
    });

    expect(result).toEqual([mockCommonScoreData]);
  });

  it('should return formatted penalty score when penalty and full version', () => {
    const result = calculateFormattedPenaltyScore({
      eventResultId: EVENT_RESULT_PENALTY,
      isShortVersion: false,
      commonScoreTotalData: mockCommonScoreData,
      totalPenaltyScore: mockTotalPenaltyScore,
      penaltyScore: mockPenaltyScore,
      byResultType: mockByResultType,
      sportId: mockSportId
    });

    expect(result).toEqual([
      {
        ...mockCommonScoreData,
        scores: ['3', '4']
      },
      ...mockPenaltyScore
    ]);
  });

  it('should return common and default result when not penalty and short version', () => {
    const result = calculateFormattedPenaltyScore({
      eventResultId: 1,
      isShortVersion: true,
      commonScoreTotalData: mockCommonScoreData,
      totalPenaltyScore: mockTotalPenaltyScore,
      penaltyScore: mockPenaltyScore,
      byResultType: [
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              number: 1,
              scopeId: 1,
              value: 1,
              scopeData: [
                { number: 1, value: 1 },
                { number: 2, value: 2 }
              ]
            }
          ]
        }
      ],
      sportId: mockSportId
    });

    expect(result).toEqual([
      mockCommonScoreData,
      {
        type: 'default',
        tag: '',
        scores: ['1', '2']
      }
    ]);
  });

  it('should return common and stripped detailed scores when not penalty and full version', () => {
    const result = calculateFormattedPenaltyScore({
      eventResultId: 1,
      isShortVersion: false,
      commonScoreTotalData: mockCommonScoreData,
      totalPenaltyScore: mockTotalPenaltyScore,
      penaltyScore: mockPenaltyScore,
      byResultType: [
        {
          resultTypeId: 1,
          resultTypeData: [
            {
              number: 1,
              scopeId: 1,
              value: 1,
              scopeData: [
                { number: 1, value: 1 },
                { number: 2, value: 2 }
              ]
            }
          ]
        }
      ],
      sportId: mockSportId
    });

    expect(result).toEqual([
      mockCommonScoreData,
      {
        type: 'default',
        resultTypeId: 1,
        scores: ['1', '2'],
        tag: ''
      }
    ]);
  });
});
