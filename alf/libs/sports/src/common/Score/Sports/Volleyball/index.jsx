import { memo } from 'react';
import { useI18n } from '@namespace/i18n';
import { COLUMN_TYPES } from '../../../../constants';
import {
  SCOPE_IDS_FOR_PERIODS,
  TOTAL_SCOPE_ID_BY_SPORT,
  TOTAL_SYMBOL_BY_SPORT
} from '../../constants';
import ScoreDetails from '../../Details';
import {
  getDetailedScoresForTable,
  getEventValues,
  getResultTypeScoreValues,
  stripScore
} from '../../utils';

const Volleyball = ({
  byResultType,
  total,
  sportId,
  eventResultId,
  isShortVersion,
  lineView
}) => {
  const { t } = useI18n();

  let formattedScoreByPeriod = [];

  if (isShortVersion) {
    formattedScoreByPeriod = [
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
    formattedScoreByPeriod = stripScore(
      getDetailedScoresForTable(byResultType),
      sportId,
      eventResultId,
      false
    );
  }

  const fullFormattedScore = [
    {
      type: COLUMN_TYPES.TOTAL,
      tag: TOTAL_SYMBOL_BY_SPORT[sportId]
        ? t(TOTAL_SYMBOL_BY_SPORT[sportId])
        : t(TOTAL_SYMBOL_BY_SPORT.default),
      scores: getEventValues(total, TOTAL_SCOPE_ID_BY_SPORT[sportId])
    },
    ...formattedScoreByPeriod
  ];

  return (
    <ScoreDetails
      scoreData={fullFormattedScore}
      isShortVersion={isShortVersion}
      lineView={lineView}
    />
  );
};

export default memo(Volleyball);
