import clsx from 'clsx';
import { useOutcomeField } from '../../store/selectors/outcome';
import MarketOutcomeContainer from '../EventMarketContainer/MarketOutcomeContainer';
import { OutcomeButtonContainer } from '../OutcomeButtonContainer';

import styles from './index.module.css';

export const OutcomeWithName = ({
  outcomeId,
  market,
  lineView,
  eventId = '',
  increasedOdds,
  styles: inlineStyles = {},
  amplitudeEntryPoint = 'event'
}) => {
  const outcomeTypeId = useOutcomeField(outcomeId, 'outcomeTypeId');

  return (
    <MarketOutcomeContainer
      styles={inlineStyles}
      classNames={{
        outcomeContainerClassName: clsx(
          styles.outcome,
          lineView && styles[lineView]
        ),
        outcomeMainClassName: styles[lineView]
      }}
      value={
        <OutcomeButtonContainer
          market={market}
          outcomeId={outcomeId}
          outcomeTypeId={outcomeTypeId}
          eventId={eventId}
          isShowName={true}
          lineView={lineView}
          amplitudeEntryPoint={amplitudeEntryPoint}
          increasedOdds={increasedOdds}
        />
      }
    />
  );
};
