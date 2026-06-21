import { memo } from 'react';
import { usePrevious } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { COLUMN_TYPES } from '../../../../constants';
import {
  BULLETS_TYPE_ID,
  SCOPE_IDS_FOR_PERIODS,
  TOTAL_SCOPE_ID_BY_SPORT,
  TOTAL_SYMBOL_BY_SPORT
} from '../../constants';
import ScoreDetails from '../../Details';
import {
  calculateBulletScore,
  getDetailedScoresForTable,
  getEventValues,
  getResultTypeScoreValues,
  stripScore
} from '../../utils';

const IceHockey = ({
  sportId,
  eventResultId,
  byResultType,
  total,
  isShortVersion,
  lineView
}) => {
  const { t } = useI18n();

  const previousByResultType = usePrevious(byResultType);
  let bulletsScore = null;
  let totalBulletsScore = null;
  if (
    byResultType &&
    eventResultId === BULLETS_TYPE_ID &&
    byResultType.some(({ resultTypeData, resultTypeId }) =>
      resultTypeId === BULLETS_TYPE_ID
        ? resultTypeData.every(
            (data) => data.number && data.scopeId && data.value
          )
        : false
    )
  ) {
    [bulletsScore, totalBulletsScore] = calculateBulletScore(
      byResultType,
      eventResultId
    );
  } else if (
    byResultType &&
    eventResultId === BULLETS_TYPE_ID &&
    previousByResultType
  ) {
    [bulletsScore, totalBulletsScore] = calculateBulletScore(
      previousByResultType,
      eventResultId
    );
  }

  const commonScoreTotalData = {
    type: COLUMN_TYPES.TOTAL,
    tag: t(TOTAL_SYMBOL_BY_SPORT.default),
    scores: getEventValues(total, TOTAL_SCOPE_ID_BY_SPORT[sportId])
  };
  let fullFormattedScore;

  if (eventResultId === BULLETS_TYPE_ID) {
    if (isShortVersion) {
      fullFormattedScore = [{ ...commonScoreTotalData }];
    } else {
      fullFormattedScore = [
        {
          ...commonScoreTotalData,
          scores: [
            totalBulletsScore?.firstTeamResult,
            totalBulletsScore?.secondTeamResult
          ]
        },
        ...bulletsScore
      ];
    }
  } else if (isShortVersion) {
    fullFormattedScore = [
      { ...commonScoreTotalData },
      {
        type: COLUMN_TYPES.DEFAULT,
        tag: '',
        scores: getResultTypeScoreValues(
          byResultType,
          eventResultId,
          SCOPE_IDS_FOR_PERIODS[sportId] || TOTAL_SCOPE_ID_BY_SPORT[sportId]
        )
      }
    ];
  } else {
    fullFormattedScore = [
      { ...commonScoreTotalData },
      ...stripScore(
        getDetailedScoresForTable(byResultType),
        sportId,
        eventResultId,
        false
      )
    ];
  }

  return (
    <ScoreDetails
      isShortVersion={isShortVersion}
      scoreData={fullFormattedScore}
      lineView={lineView}
    />
  );
};

export default memo(IceHockey);
