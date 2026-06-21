import { useContext } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { convertOutcome } from '@namespace/bets/src/utils/convertOutcome';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { BET_SLIP_STATUS_MAP, VIP_BETSLIP_INFO_ERRORS } from '../../constants';
import {
  betslipActions,
  useBetsEventIds,
  useBetslipStore,
  useBetsOutcomeIds
} from '../../store';

const {
  INCREMENT_OUTCOME_CLICK_COUNTER,
  SET_BETSLIP_STATUS,
  ADD_TO_STORE,
  DELETE_FROM_STORE,
  CLEAN_STORE
} = betslipActions;

const useBetSlip = (outcome = {}, market = {}) => {
  const { outcomeId, outcomeVisible, outcomeCoef } = outcome;
  const { marketSuspend, serviceId, eventId, marketId, marketTemplateId } =
    market;
  const { isProcessing, isDone, status, oddsType, basketErrors } =
    useBetslipStore([
      'isProcessing',
      'isDone',
      'status',
      'oddsType',
      'basketErrors'
    ]);
  const checkedOutcomesId = useBetsOutcomeIds();
  const checkedEventsId = useBetsEventIds();
  const [settings = {}] = useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings;
  const { placeBetIsActive = true } = siteConfig;
  const { cyberSport } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();

  const addBet = () => {
    ADD_TO_STORE({
      bets: [
        {
          serviceId,
          eventId,
          marketId,
          outcomeId
        }
      ]
    }).catch(console.error);
  };

  const deleteBet = () => {
    DELETE_FROM_STORE({
      bets: [
        {
          serviceId,
          eventId,
          outcomeId
        }
      ]
    }).catch((error) => console.error(error));
  };

  const betHandler = ({
    sportId,
    sportName,
    eventName,
    coef,
    amplitudeEntryPoint
  }) => {
    if (!placeBetIsActive) {
      return false;
    }
    const errorKey = basketErrors?.errors?.[0]?.c;
    const isVipBettingPropose = VIP_BETSLIP_INFO_ERRORS.includes(errorKey);
    const attr = {
      entry_point: amplitudeEntryPoint,
      event_id: eventId,
      event_name: eventName,
      sport_id: sportId,
      sport_name: sportName
    };

    if (
      !marketSuspend &&
      outcomeVisible &&
      !isProcessing &&
      !isVipBettingPropose
    ) {
      INCREMENT_OUTCOME_CLICK_COUNTER();
      if (checkedOutcomesId.includes(outcomeId)) {
        if (status !== BET_SLIP_STATUS_MAP.ACTIVE) {
          SET_BETSLIP_STATUS({ status: BET_SLIP_STATUS_MAP.ACTIVE });
        }
        deleteBet();
        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_OUTCOME_DELETE,
          attributes: attr,
          isMatchPath: true,
          additionalRoutes: { cybersport: cyberSport }
        });
      } else if (!isProcessing && isDone) {
        CLEAN_STORE()
          .then(() => {
            addBet();
            SET_BETSLIP_STATUS({ status: BET_SLIP_STATUS_MAP.ACTIVE });
          })
          .catch(console.error);
      } else {
        addBet();
        SET_BETSLIP_STATUS({ status: BET_SLIP_STATUS_MAP.ACTIVE });
        if (checkedEventsId.includes(eventId)) {
          logAmplitude({
            actionName: LOG_ACTIONS.SPORTS_BOOK_OUTCOME_DELETE,
            attributes: attr,
            isMatchPath: true,
            additionalRoutes: { cybersport: cyberSport }
          });
        }
        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_OUTCOME_ADD,
          attributes: { ...attr, coef },
          isMatchPath: true,
          additionalRoutes: { cybersport: cyberSport }
        });
      }
    }

    return null;
  };

  return {
    placeBet: betHandler,
    isSelected: checkedOutcomesId.includes(outcomeId),
    coef: convertOutcome(outcomeCoef, marketTemplateId, oddsType)
  };
};

export default useBetSlip;
