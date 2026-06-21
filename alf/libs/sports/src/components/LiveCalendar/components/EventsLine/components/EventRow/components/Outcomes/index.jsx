import { ascend, prop, sort } from 'ramda';
import { Box } from '@alf/uikit';
import { EmptyMarket } from '../../../../../../../../common/EventMarketContainer/EmptyMarket';
import MarketOutcomeContainer from '../../../../../../../../common/EventMarketContainer/MarketOutcomeContainer';
import { OutcomeButtonContainer } from '../../../../../../../../common/OutcomeButtonContainer';
import { MATCH_RESULT_MARKET_TEMPLATE_ID } from '../../../../../../../../constants';
import { useEventField } from '../../../../../../../../store';

import styles from './index.module.css';

export const Outcomes = ({ eventId, lineView, 'data-role': dataRole }) => {
  const outcomes = useEventField(eventId, 'outcomes');
  let sortedOutcomes;

  // TODO REMOVE after BE fix, see SUP-28475
  try {
    sortedOutcomes =
      (outcomes && sort(ascend(prop('outcomeId')), outcomes)) || outcomes;
  } catch {
    console.warn('outcomes...');
  }

  return (
    <Box
      onClick={(e) => e.stopPropagation()}
      className={`${styles.marketContainer} ${styles[lineView] || ''}`}
    >
      {sortedOutcomes?.length > 0 ? (
        <Box className={styles.outcomes}>
          {sortedOutcomes.map(({ outcomeId, serviceId, marketId }) => (
            <MarketOutcomeContainer
              data-role={`${dataRole}-${outcomeId}`}
              key={outcomeId}
              outcomeId={outcomeId}
              lineView={lineView}
              classNames={{
                outcomeContainerClassName: `${
                  styles.outcomeContainerClassName
                } ${styles[lineView] || ''}`
              }}
              value={
                <OutcomeButtonContainer
                  eventId={eventId}
                  outcomeId={outcomeId}
                  market={{ serviceId, marketId, eventId }}
                  lineView={lineView}
                />
              }
            />
          ))}
        </Box>
      ) : (
        <EmptyMarket
          marketTemplateId={MATCH_RESULT_MARKET_TEMPLATE_ID}
          lineView={lineView}
        />
      )}
    </Box>
  );
};
