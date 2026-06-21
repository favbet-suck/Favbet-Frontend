import {
  RESULT_TYPE_IDS,
  SCOPE_IDS,
  SPORT_IDS
} from '../../../../../../constants';
import type {
  ByResultTypeNode,
  ResultTypeId,
  ScopeDataNode,
  ScopeId,
  SportId
} from '../../../../../types';
import type { ScoreGetter } from '../../types';

const getValueByResultTypeIdAndScopeIdForParticipant = (
  resultTypeData: ByResultTypeNode[],
  resultTypeIds: ResultTypeId[],
  scopeId: ScopeId,
  playerNumber: number
) => {
  const filteredByResultId = resultTypeData.filter(({ resultTypeId: rId }) =>
    resultTypeIds.includes(rId)
  );

  const filteredByScopeIdAndPlayerNumber = filteredByResultId
    .map(({ resultTypeData: rTD }) =>
      rTD
        .filter(({ scopeId: sId }) => sId === scopeId)
        .map(({ scopeData }) =>
          scopeData
            .filter(({ number }) => number === playerNumber)
            .map(({ value }) => value)
        )
    )
    .map((value) => {
      if (value.length > 0) {
        const [[v]] = value;
        return v;
      }
      return undefined;
    })
    .filter((v) => v !== undefined);

  return filteredByScopeIdAndPlayerNumber.reduce(
    (acc, value) => acc + value,
    0
  );
};

const getParticipantScoreTotalByScopeId = (
  resultTotalData: ScopeDataNode[],
  scopeId: ScopeId,
  playerNumber: number
) => {
  const totalForScopeId = resultTotalData.find(
    ({ scopeId: id }) => id === scopeId
  );
  const { scopeData } = totalForScopeId || {};

  return scopeData?.find(({ number }) => number === playerNumber)?.value ?? 0;
};

const getSoccerScores: ScoreGetter = (
  resultByTypeData,
  resultTotalData,
  firstPlayerNumber,
  secondPlayerNumber
) => ({
  firstParticipantTotalPoints: getParticipantScoreTotalByScopeId(
    resultTotalData,
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantTotalPoints: getParticipantScoreTotalByScopeId(
    resultTotalData,
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantTotalPointsInFT:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.HALF_1],
      SCOPE_IDS.POINTS,
      firstPlayerNumber
    ),
  secondParticipantTotalPointsInFT:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.HALF_1],
      SCOPE_IDS.POINTS,
      secondPlayerNumber
    ),
  firstParticipantTotalPointsInST:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.HALF_2],
      SCOPE_IDS.POINTS,
      firstPlayerNumber
    ),
  secondParticipantTotalPointsInST:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.HALF_2],
      SCOPE_IDS.POINTS,
      secondPlayerNumber
    ),
  firstParticipantTotalPointsInET:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.EXTRATIME_1],
      SCOPE_IDS.POINTS,
      firstPlayerNumber
    ),
  secondParticipantTotalPointsInET:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.EXTRATIME_1],
      SCOPE_IDS.POINTS,
      secondPlayerNumber
    ),
  firstParticipantTotalPointsInET2:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.EXTRATIME_2],
      SCOPE_IDS.POINTS,
      firstPlayerNumber
    ),
  secondParticipantTotalPointsInET2:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.EXTRATIME_2],
      SCOPE_IDS.POINTS,
      secondPlayerNumber
    ),
  firstParticipantTotalPenaltyPoints:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.PENALTIES],
      SCOPE_IDS.PEN,
      firstPlayerNumber
    ),
  secondParticipantTotalPenaltyPoints:
    getValueByResultTypeIdAndScopeIdForParticipant(
      resultByTypeData,
      [RESULT_TYPE_IDS.PENALTIES],
      SCOPE_IDS.PEN,
      secondPlayerNumber
    )
});

const getBasketballScores: ScoreGetter = (
  resultByTypeData,
  resultTotalData,
  firstPlayerNumber,
  secondPlayerNumber
) => ({
  firstParticipantTotalPoints: getParticipantScoreTotalByScopeId(
    resultTotalData,
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantTotalPoints: getParticipantScoreTotalByScopeId(
    resultTotalData,
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantQ1Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER1],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantQ1Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER1],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantQ2Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER2],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantQ2Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER2],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantQ3Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER3],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantQ3Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER3],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantQ4Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER4],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantQ4Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER4],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantQ4ETPoints: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER4_WITH_ET],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantQ4ETPoints: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.QUARTER4_WITH_ET],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  )
});

const getVolleyballScores: ScoreGetter = (
  resultByTypeData,
  resultTotalData,
  firstPlayerNumber,
  secondPlayerNumber
) => ({
  firstParticipantTotalPoints: getParticipantScoreTotalByScopeId(
    resultTotalData,
    SCOPE_IDS.SETS,
    firstPlayerNumber
  ),
  secondParticipantTotalPoints: getParticipantScoreTotalByScopeId(
    resultTotalData,
    SCOPE_IDS.SETS,
    secondPlayerNumber
  ),
  firstParticipantSet1Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_1],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet1Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_1],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantSet2Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_2],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet2Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_2],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantSet3Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_3],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet3Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_3],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantSet4Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_4],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet4Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_4],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantSet5Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_5],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet5Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_5],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantSet6Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_6],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet6Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_6],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  ),
  firstParticipantSet7Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_7],
    SCOPE_IDS.POINTS,
    firstPlayerNumber
  ),
  secondParticipantSet7Points: getValueByResultTypeIdAndScopeIdForParticipant(
    resultByTypeData,
    [RESULT_TYPE_IDS.VOLLEYBALL_SET_7],
    SCOPE_IDS.POINTS,
    secondPlayerNumber
  )
});

/**
 * Gets participants values for scopes by sportId and result types
 */
const SCORE_GETTERS_MAP: Record<SportId, ScoreGetter> = {
  [SPORT_IDS.SOCCER]: getSoccerScores,
  [SPORT_IDS.BASKETBALL]: getBasketballScores,
  [SPORT_IDS.VOLLEYBALL]: getVolleyballScores
};

/**
 * Gets participants values for scopes by sportId and result types
 */
export const getScoreForSport = (
  resultByTypeData: ByResultTypeNode[],
  resultTotalData: ScopeDataNode[],
  sportId: SportId,
  firstPlayerNumber: number,
  secondPlayerNumber: number
) =>
  SCORE_GETTERS_MAP[sportId]
    ? SCORE_GETTERS_MAP[sportId](
        resultByTypeData,
        resultTotalData,
        firstPlayerNumber,
        secondPlayerNumber
      )
    : null;
