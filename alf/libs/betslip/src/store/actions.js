import { makeActions } from '@namespace/helpers-store';
import { socketSend } from '@namespace/socket';
import { BET_TYPES_KEYS, BETSLIP_INITIAL_SERVICE_ID } from '../constants';
import formatVariables from '../utils/formatVariables';
import { generateBetslipSign } from '../utils/generateBetslipSign';
import { getBetslipKey } from '../utils/localStorage';
import { setIsValidatingAmount } from './actionFns/setIsValidatingAmount';
import { setUnvalidatedBetAmount } from './actionFns/setUnvalidatedBetAmount';
import {
  acceptBetslip,
  incrementOutcomeClickCounter,
  openBetslipSettings,
  openBetslipTab,
  setBasketErrors,
  setBetslipData,
  setBetslipOpen,
  setBetslipStatus,
  setErrors,
  setFastBet,
  setOddsType,
  showPreorder
} from './actionFns';
import { useBetslipStore } from './store';

const getSyncMutationVariables = (bet) => ({
  currency: bet.currency,
  coef: bet.coef,
  bet_type: bet.type,
  sum: bet.bet,
  unvalidatedBetAmount: bet.unvalidatedBetAmount,
  possible_win: bet.possibleWin,
  outcome_ids: bet.outcomeIds,
  type_changes: bet.typeChanges
});

const dataMutationBetslip = (query) => ({
  cmd: 'do_proto_v1',
  data: {
    mutation: {
      [getBetslipKey()]: query
    }
  }
});

export const actionsCreator = () => ({
  SET_BETSLIP_DATA: setBetslipData,
  ACCEPT_BETSLIP: acceptBetslip,
  SET_ODDS_TYPE: setOddsType,
  SET_BETSLIP_STATUS: setBetslipStatus,
  SHOW_PREORDER: showPreorder,
  SET_FAST_BET: setFastBet,
  SET_ERRORS: setErrors,
  SET_BASKET_ERRORS: setBasketErrors,
  // todo: this prop used to catch user click on outcome, fix
  INCREMENT_OUTCOME_CLICK_COUNTER: incrementOutcomeClickCounter,
  SET_BETSLIP_OPEN: setBetslipOpen,
  OPEN_BETSLIP_SETTINGS: openBetslipSettings,
  OPEN_BETSLIP_TAB: openBetslipTab,

  ADD_TO_STORE: ({ bets }) =>
    Promise.all(
      bets.map((bet) =>
        socketSend(
          dataMutationBetslip({
            push: {
              variables: {
                event_id: Number(bet.eventId),
                market_id: Number(bet.marketId),
                id: Number(bet.outcomeId),
                service_id: Number(bet.serviceId)
              }
            }
          })
        )
      )
    ),
  DELETE_FROM_STORE: ({ bets }) =>
    Promise.all(
      bets.map((bet) =>
        socketSend(
          dataMutationBetslip({
            pop: {
              variables: {
                id: bet.outcomeId
              }
            }
          })
        )
      )
    ),
  CLEAN_STORE: () =>
    socketSend(
      dataMutationBetslip({
        popAll: {
          variables: {}
        }
      })
    ),
  CLEAN_INACTIVE_BETS: () =>
    socketSend(
      dataMutationBetslip({
        delete_inactive: {
          variables: {}
        }
      })
    ),
  SET_STORE_ACCEPT: () =>
    socketSend(
      dataMutationBetslip({
        takePrices: {}
      })
    ),
  TAKE_STAKE_INFO: () =>
    socketSend(
      dataMutationBetslip({
        takeStakeInfo: {}
      })
    ),
  SET_TYPE_CHANGES: ({ typeChange }) =>
    socketSend(
      dataMutationBetslip({
        oddsEvent: {
          variables: {
            type_changes: parseInt(typeChange, 10)
          }
        }
      })
    ),
  FETCH_STORE: ({
    // todo when moved to zustand - take serviceId from basket, defaulting to this value below
    serviceId = BETSLIP_INITIAL_SERVICE_ID,
    ...params
  } = {}) =>
    socketSend({
      cmd: 'do_proto_v1',
      data: {
        query: {
          [getBetslipKey()]: {
            variables: {
              service_id: serviceId,
              ...params
            }
          }
        }
      }
    }),
  MAKE_BET: (bet) =>
    socketSend(
      dataMutationBetslip({
        pushStake: {
          variables: {
            ...getSyncMutationVariables(bet),
            sign: generateBetslipSign(bet)
          }
        }
      })
    ),
  SET_STORE_TYPE: ({ betType, selectedSystems, ...rest }) => {
    const variables = formatVariables({ betType, selectedSystems, ...rest });

    return socketSend(
      dataMutationBetslip({
        [BET_TYPES_KEYS[betType]]: {
          variables
        }
      })
    );
  },
  MAKE_PREORDER: () =>
    socketSend(
      dataMutationBetslip({
        print: {}
      })
    ),
  FIX_SYSTEM: (id) =>
    socketSend(
      dataMutationBetslip({
        fix: {
          variables: {
            id
          }
        }
      })
    ),
  CHECK_OUTCOME: (id) =>
    socketSend(
      dataMutationBetslip({
        check: {
          variables: {
            id
          }
        }
      })
    ),
  SET_STORE_AMOUNT: async (sum) => {
    setIsValidatingAmount(true);
    setUnvalidatedBetAmount(sum);

    const response = await socketSend(
      dataMutationBetslip({
        stake: {
          variables: {
            bet: sum
          }
        }
      })
    );

    setIsValidatingAmount(false);

    return response;
  },
  SWITCH_FREE_BET: () =>
    socketSend(
      dataMutationBetslip({
        freeBet: {}
      })
    ),
  ONE_CLICK_BET: () =>
    socketSend(
      dataMutationBetslip({
        touchBet: {}
      })
    ),
  ONE_CLICK_BET_PUSH_STAKE: (bet) =>
    socketSend(
      dataMutationBetslip({
        pushFastStake: {
          variables: {
            ...getSyncMutationVariables(bet),
            sign: generateBetslipSign(bet)
          }
        }
      })
    ),
  PUSH_VIP_PRICES: async (bet) => fetch(`/bets/store/vip_pay_approve/${bet}`),
  PUSH_VIP_MAX: (bet) =>
    socketSend(
      dataMutationBetslip({
        pushVipMax: {
          variables: {
            ...getSyncMutationVariables(bet),
            sign: generateBetslipSign(bet)
          }
        }
      })
    ),
  PUSH_VIP_STAKE: (betData) =>
    fetch(
      `/bets/store/vip_pay/${betData.bet}?sign=${generateBetslipSign(betData)}`
    )
});

export const betslipActions = makeActions(actionsCreator, useBetslipStore);
