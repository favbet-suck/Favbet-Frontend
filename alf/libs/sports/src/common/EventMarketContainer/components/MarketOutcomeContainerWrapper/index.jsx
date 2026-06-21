import { isEmpty } from 'lodash-es';
import { useOutcomeField } from '../../../../store/selectors/outcome';
import { OutcomeButtonContainer } from '../../../OutcomeButtonContainer';
import MarketOutcomeContainer from '../../MarketOutcomeContainer';

const OutcomeButtonContainerWrapper = ({
  outcomeId,
  lineView,
  classNames,
  market,
  eventId,
  isShowName,
  isShowShortName,
  amplitudeEntryPoint,
  abortAndRedirect = false,
  redirectAfterBet = false
}) => {
  const outcomeTypeId = useOutcomeField(outcomeId, 'outcomeTypeId');

  return (
    <MarketOutcomeContainer
      data-role={`market-outcome${!isEmpty(outcomeTypeId) ? `-${outcomeTypeId}` : ''}`}
      lineView={lineView}
      classNames={classNames}
      value={
        <OutcomeButtonContainer
          outcomeId={outcomeId}
          market={market}
          eventId={eventId}
          outcomeTypeId={outcomeTypeId}
          isShowName={isShowName}
          lineView={lineView}
          isShowShortName={isShowShortName}
          classNames={classNames}
          amplitudeEntryPoint={amplitudeEntryPoint}
          abortAndRedirect={abortAndRedirect}
          redirectAfterBet={redirectAfterBet}
        />
      }
    />
  );
};

export default OutcomeButtonContainerWrapper;
