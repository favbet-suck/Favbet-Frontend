import { getScoreForSport } from './getters';

describe('score setScore getters: ', () => {
  test('should return correct score for football', () => {
    const resultByTypeData = [
      {
        resultTypeId: 7,
        resultTypeData: [
          {
            scopeId: 1,
            scopeData: [
              {
                playerNumber: 1,
                value: [1, 2, 3, 4, 5]
              }
            ]
          }
        ]
      }
    ];
    const resultTotalData = [];
    const sportId = 1;
    const firstPlayerNumber = 1;
    const secondPlayerNumber = 2;
    const mockScore = {
      firstParticipantTotalPenaltyPoints: 0,
      firstParticipantTotalPoints: 0,
      firstParticipantTotalPointsInET: 0,
      firstParticipantTotalPointsInET2: 0,
      firstParticipantTotalPointsInFT: 0,
      firstParticipantTotalPointsInST: 0,
      secondParticipantTotalPenaltyPoints: 0,
      secondParticipantTotalPoints: 0,
      secondParticipantTotalPointsInET: 0,
      secondParticipantTotalPointsInET2: 0,
      secondParticipantTotalPointsInFT: 0,
      secondParticipantTotalPointsInST: 0
    };

    const result = getScoreForSport(
      resultByTypeData,
      resultTotalData,
      sportId,
      firstPlayerNumber,
      secondPlayerNumber
    );

    expect(result).toEqual(mockScore);
  });

  test('should return correct score for football with empty scopeData', () => {
    const resultByTypeData = [
      {
        resultTypeId: 7,
        resultTypeData: []
      }
    ];
    const resultTotalData = [];
    const sportId = 1;
    const firstPlayerNumber = 1;
    const secondPlayerNumber = 2;
    const mockScore = {
      firstParticipantTotalPenaltyPoints: 0,
      firstParticipantTotalPoints: 0,
      firstParticipantTotalPointsInET: 0,
      firstParticipantTotalPointsInET2: 0,
      firstParticipantTotalPointsInFT: 0,
      firstParticipantTotalPointsInST: 0,
      secondParticipantTotalPenaltyPoints: 0,
      secondParticipantTotalPoints: 0,
      secondParticipantTotalPointsInET: 0,
      secondParticipantTotalPointsInET2: 0,
      secondParticipantTotalPointsInFT: 0,
      secondParticipantTotalPointsInST: 0
    };

    const result = getScoreForSport(
      resultByTypeData,
      resultTotalData,
      sportId,
      firstPlayerNumber,
      secondPlayerNumber
    );

    expect(result).toEqual(mockScore);
  });

  test('should return correct score for basketball', () => {
    const resultByTypeData = [];
    const resultTotalData = [];
    const sportId = 23;
    const firstPlayerNumber = 1;
    const secondPlayerNumber = 2;
    const mockScore = {
      firstParticipantTotalPoints: 0,
      secondParticipantTotalPoints: 0,
      firstParticipantQ1Points: 0,
      secondParticipantQ1Points: 0,
      firstParticipantQ2Points: 0,
      secondParticipantQ2Points: 0,
      firstParticipantQ3Points: 0,
      secondParticipantQ3Points: 0,
      firstParticipantQ4Points: 0,
      secondParticipantQ4Points: 0,
      firstParticipantQ4ETPoints: 0,
      secondParticipantQ4ETPoints: 0
    };

    const result = getScoreForSport(
      resultByTypeData,
      resultTotalData,
      sportId,
      firstPlayerNumber,
      secondPlayerNumber
    );

    expect(result).toEqual(mockScore);
  });

  test('should return correct score for volleyball', () => {
    const resultByTypeData = [];
    const resultTotalData = [];
    const sportId = 51;
    const firstPlayerNumber = 1;
    const secondPlayerNumber = 2;
    const mockScore = {
      firstParticipantTotalPoints: 0,
      secondParticipantTotalPoints: 0,
      firstParticipantSet1Points: 0,
      secondParticipantSet1Points: 0,
      firstParticipantSet2Points: 0,
      secondParticipantSet2Points: 0,
      firstParticipantSet3Points: 0,
      secondParticipantSet3Points: 0,
      firstParticipantSet4Points: 0,
      secondParticipantSet4Points: 0,
      firstParticipantSet5Points: 0,
      secondParticipantSet5Points: 0,
      firstParticipantSet6Points: 0,
      secondParticipantSet6Points: 0,
      firstParticipantSet7Points: 0,
      secondParticipantSet7Points: 0
    };

    const result = getScoreForSport(
      resultByTypeData,
      resultTotalData,
      sportId,
      firstPlayerNumber,
      secondPlayerNumber
    );

    expect(result).toEqual(mockScore);
  });

  test('should return null for invalid sportId', () => {
    const resultByTypeData = {};
    const resultTotalData = {};
    const sportId = 999;
    const firstPlayerNumber = 1;
    const secondPlayerNumber = 2;

    const result = getScoreForSport(
      resultByTypeData,
      resultTotalData,
      sportId,
      firstPlayerNumber,
      secondPlayerNumber
    );

    expect(result).toBeNull();
  });
});
