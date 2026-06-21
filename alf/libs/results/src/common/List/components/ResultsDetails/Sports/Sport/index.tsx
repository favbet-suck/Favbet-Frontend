import { useMemo } from 'react';
import { groupBy } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import {
  RESULT_DETAIL_ICONS,
  RESULT_TYPE_IDS_BY_SPORT_MAP,
  SCOPE_IDS_BY_SPORT_MAP
} from '../../../../../../constants';
import {
  EventResultTotal,
  SportEventItem
} from '../../../../../../store/types';

import styles from '../../../../index.module.css';

const SCOPE_ID = 'scopeId';
const RESULTS_TYPE_ID = 'resultTypeId';

const ResultsDetailsItem = ({
  eventResultTotal,
  scopeId,
  resultTypeIds
}: {
  eventResultTotal: EventResultTotal;
  scopeId: number;
  resultTypeIds: number[];
}) => {
  const { byPeriod = [], total = [] } = eventResultTotal;
  // total results for current category (total yellow cards, total red cards, etc.)
  const currentTotalResults = useMemo(
    () => groupBy(total, SCOPE_ID)[scopeId] || [],
    [total, scopeId]
  );
  // results for current category by periods (yellow card by periods, red cards by periods, etc.)
  const currentResultsForPeriods = useMemo(
    () => groupBy(byPeriod, SCOPE_ID)[scopeId] || [],
    [byPeriod, scopeId]
  );
  // const link = useMemo(() => buildGetLink(activeSportsMenuTab), [activeSportsMenuTab]);
  // results by period grouped by result type (results for 1-st half, 2-nd half, etc.)
  const periodResultsByResultType = useMemo(
    () => groupBy(currentResultsForPeriods, RESULTS_TYPE_ID),
    [currentResultsForPeriods]
  );

  // results string for periods for current category like "1:0, 2:0"
  const resultForPeriods = resultTypeIds.reduce((acc, resultTypeId, index) => {
    let currentResultsByResultType = '';

    if (periodResultsByResultType[resultTypeId]) {
      currentResultsByResultType = periodResultsByResultType[resultTypeId]
        .sort((a, b) => a.number - b.number)
        .map(({ value }) => value)
        .join(':');
    }

    const separator = currentResultsByResultType && index > 0 ? ', ' : '';

    return acc + separator + currentResultsByResultType;
  }, '');

  // total result string for current category like "1:2"
  const totalResults = currentTotalResults
    .sort((a, b) => a.number - b.number)
    .map(({ value }) => value)
    .join(':');
  const { icon, color } = RESULT_DETAIL_ICONS[scopeId];

  return (
    <Box align="center" right="s">
      <Icon size="xs" name={icon} color={color} />
      <AText
        breed="R"
        size="s"
        color="line_infotxt_5"
        className={styles.additionalResults}
      >
        {`${totalResults} (${resultForPeriods})`}
      </AText>
    </Box>
  );
};

const Sport = ({ eventData }: { eventData: SportEventItem }) => {
  const { eventResultTotal, totalResult, sportId } = eventData;
  const scopeIds = SCOPE_IDS_BY_SPORT_MAP[sportId];
  const resultTypeIds = RESULT_TYPE_IDS_BY_SPORT_MAP[sportId];

  return (
    <Box align="center">
      <AText
        data-role="results-total-result"
        breed="B"
        size="s"
        color="line_infotxt_5"
        className={styles.totalPoints}
      >
        {totalResult}
      </AText>
      {eventResultTotal && (
        <Box align="center">
          {scopeIds.map((scopeId: number) => (
            <AText breed="R" size="s" color="line_infotxt_5" key={scopeId}>
              <ResultsDetailsItem
                eventResultTotal={eventResultTotal}
                scopeId={scopeId}
                resultTypeIds={resultTypeIds}
              />
            </AText>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Sport;
