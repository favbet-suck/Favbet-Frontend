import { useMemo } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SERVICE_ID_TYPE_MAP } from '@namespace/bets';
import { useBetSlip } from '@namespace/betslip';
import { useOutcomeCalculation } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useHistory } from '@namespace/router';
import { useEventLink } from '../../hooks/useEventLink';
import { useOutcomeCoefChange } from '../../hooks/useOutcomeCoefChange';
import { useEventFields } from '../../store';
import { useOutcome } from '../../store/selectors/outcome';
import { OutcomeButton } from '../OutcomeButton';

const minVisibleCoef = 1.01;

export const OutcomeButtonContainer = ({
  outcomeId,
  outcomeTypeId,
  market,
  eventId,
  isShowName,
  isShowShortName,
  lineView,
  amplitudeEntryPoint,
  increasedOdds,
  abortAndRedirect = false,
  redirectAfterBet = false
}) => {
  const outcome = useOutcome(outcomeId);
  const { outcomeVisible, outcomeName, outcomeShortName } = outcome;
  const history = useHistory();

  const name = useMemo(() => {
    if (isShowName) {
      return outcomeName;
    }
    if (isShowShortName) {
      return outcomeShortName;
    }
    return null;
  }, [isShowName, isShowShortName, outcomeShortName, outcomeName]);

  const eventLink = useEventLink({ eventId });

  const { marketSuspend, marketId } = market;
  const { placeBet, isSelected, coef } = useBetSlip(outcome, market);
  const outcomeChange = useOutcomeCoefChange(coef);
  const isShowOutcome =
    !marketSuspend && outcomeVisible && Number(coef) >= minVisibleCoef;
  const { isDesktopDevice } = useDeviceStore();
  const outcomeCalculation = useOutcomeCalculation();
  const coefficient = outcomeCalculation(coef);
  const { sportId, sportName, eventName, serviceId } = useEventFields({
    eventId,
    fields: ['sportId', 'sportName', 'eventName', 'serviceId', 'service']
  });

  const handleBetClick = () => {
    if (isSelected) {
      logAction(LOG_ACTIONS.OUTCOME_DELETE, {
        outcomeId
      });
    }

    logAction(LOG_ACTIONS.SELECTED_OUTCOME, {
      matchId: eventId,
      outcome: coef,
      marketId,
      outcomeId,
      isSelected,
      service: SERVICE_ID_TYPE_MAP[serviceId]
    });

    if (abortAndRedirect) {
      history.push(eventLink);

      return;
    }

    placeBet({ sportId, sportName, eventName, coef, amplitudeEntryPoint });

    if (redirectAfterBet && !isSelected) {
      history.push(eventLink);
    }
  };

  return (
    <OutcomeButton
      coefficient={coefficient}
      name={name}
      isShowOutcome={isShowOutcome}
      increasedOdds={increasedOdds}
      outcomeChange={outcomeChange}
      onClick={handleBetClick}
      isSelected={isSelected}
      isDesktopDevice={isDesktopDevice}
      lineView={lineView}
      outcomeTypeId={outcomeTypeId}
      eventId={eventId}
    />
  );
};
