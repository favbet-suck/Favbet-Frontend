import { memo, useMemo } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import {
  SORTED_OUTCOMES__MARKET_TEMPLATE_IDS,
  SUMMARIES_RESULT_TYPE_IDS,
  TWO_COLUMNS_MARKET_TEMPLATE_VIEW_IDS
} from '../../../constants';
import { OutcomeWithName } from '../../OutcomeWithName';
import { sortMarkets } from './utils';

import styles from './index.module.css';

export const MarketsTypeSection = memo((props) => {
  const {
    title,
    listOfMarkets,
    marketsOutcomes,
    lineView,
    eventId = ''
  } = props;

  const markets = useMemo(
    () => sortMarkets(listOfMarkets, marketsOutcomes),
    [listOfMarkets, marketsOutcomes]
  );

  const periodTitle = title.toLowerCase().replaceAll(' ', '-');

  return (
    <Box direction="column">
      <Box
        className={clsx(styles.titleContainer, lineView && styles[lineView])}
        justify="center"
        align="center"
        data-role={`market-${periodTitle}`}
      >
        <AText breed="R" size="m" color="line_txt_4">
          {title}
        </AText>
      </Box>
      <Box wrap={true}>
        {markets.map((market) => {
          const {
            marketId,
            outcomeIds,
            resultTypeId,
            increasedOdds,
            marketTemplateViewId,
            marketTemplateId,
            marketTemplateViewSchema
          } = market;
          const outcomes = outcomeIds
            .map((outcomeId) => marketsOutcomes?.[outcomeId])
            .filter(Boolean);

          if (marketTemplateViewSchema) {
            outcomes.sort((a, b) => a.outcomeTypeId - b.outcomeTypeId);
          }

          if (
            SUMMARIES_RESULT_TYPE_IDS.includes(resultTypeId) ||
            SORTED_OUTCOMES__MARKET_TEMPLATE_IDS.includes(marketTemplateId)
          ) {
            outcomes.sort((a, b) => a.outcomeCoef - b.outcomeCoef);
          }

          const outcomesCount = outcomes.length;
          let partialCount = outcomesCount % 3 === 0 ? '33.33333%' : '50%';

          if (
            TWO_COLUMNS_MARKET_TEMPLATE_VIEW_IDS.includes(marketTemplateViewId)
          ) {
            partialCount = '50%';
          }

          const outcomeFieldWidth = outcomesCount === 1 ? '100%' : partialCount;

          return (
            <Box
              key={marketId}
              wrap={true}
              className={clsx(
                styles.outcomeWithNameContainer,
                lineView && styles[lineView]
              )}
              data-role={`outcome-container-${periodTitle}`}
            >
              {outcomes.map(({ outcomeId }) => (
                <OutcomeWithName
                  key={outcomeId}
                  outcomeId={outcomeId}
                  market={market}
                  lineView={lineView}
                  eventId={eventId}
                  increasedOdds={increasedOdds}
                  styles={{
                    width: outcomeFieldWidth
                  }}
                />
              ))}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
});

MarketsTypeSection.propTypes = {
  title: PropTypes.string,
  listOfMarkets: PropTypes.array.isRequired,
  marketsOutcomes: PropTypes.object.isRequired,
  lineView: PropTypes.string
};

MarketsTypeSection.displayName = 'MarketsTypeSection';
