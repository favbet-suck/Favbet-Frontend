import { Fragment, memo } from 'react';
import MarketOutcomeContainerWrapper from './components/MarketOutcomeContainerWrapper';
import TwoField from './components/TwoField';
import { VIEWS_MAP } from './constants';

const EventMarketInner = memo(
  ({
    marketTemplateViewId,
    outcomeIds,
    eventId,
    market,
    isShowName,
    isShowShortName,
    lineView,
    amplitudeEntryPoint,
    classNames,
    abortAndRedirect = false,
    redirectAfterBet = false
  }) => {
    if (marketTemplateViewId) {
      return outcomeIds.map((outcomeId, i) => (
        <Fragment key={`${eventId}-${outcomeId}`}>
          <MarketOutcomeContainerWrapper
            outcomeId={outcomeId}
            lineView={lineView}
            classNames={classNames}
            market={market}
            eventId={eventId}
            isShowName={isShowName}
            isShowShortName={isShowShortName}
            amplitudeEntryPoint={amplitudeEntryPoint}
            abortAndRedirect={abortAndRedirect}
            redirectAfterBet={redirectAfterBet}
          />
          {marketTemplateViewId === VIEWS_MAP.TWO_FIELD && i === 0 && (
            <TwoField lineView={lineView} outcomeId={outcomeIds[0]} />
          )}
        </Fragment>
      ));
    }

    return null;
  }
);

const EventMarketContainer = memo(
  ({
    market = {},
    eventId,
    isShowName,
    isShowShortName,
    outcomeIds = [],
    lineView,
    amplitudeEntryPoint,
    classNames,
    abortAndRedirect = false,
    redirectAfterBet = false
  }) => {
    const { marketTemplateViewId } = market || {};

    return (
      <EventMarketInner
        marketTemplateViewId={marketTemplateViewId}
        outcomeIds={outcomeIds}
        eventId={eventId}
        market={market}
        isShowName={isShowName}
        isShowShortName={isShowShortName}
        lineView={lineView}
        classNames={classNames}
        amplitudeEntryPoint={amplitudeEntryPoint}
        abortAndRedirect={abortAndRedirect}
        redirectAfterBet={redirectAfterBet}
      />
    );
  }
);

export default EventMarketContainer;
