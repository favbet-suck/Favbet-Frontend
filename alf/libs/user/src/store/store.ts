import { lensPath, mergeRight, over, pipe, set, when } from 'ramda';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_STATE_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '@namespace/bonuses/src/constants';
import {
  createHookStore,
  createUseSelector,
  type Init,
  STORE_NAMES
} from '@namespace/helpers-store';
import { LINE_VIEW_TYPES, USER_ROLES } from '../constants';
import { parseBTagParam } from '../utils/parseBTagParam';
import type { UserState } from './types';

export const initialState: UserState = {
  id: undefined as unknown as number,
  role: USER_ROLES.GUEST,
  settings: {
    bTag: {},
    lineViewType: LINE_VIEW_TYPES.BUTTON
  },
  counters: {
    messagesCount: 0,
    [BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.REAL_MONEY]]: 0,
    [BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.FREE_SPIN]]: 0,
    [BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.RISK_FREE]]: 0,
    [BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.ALL]]: 0,
    [BONUS_STATE_TYPES[OTHER_BONUS_TYPES.JACKPOT_WINS]]: 0,
    [BONUS_STATE_TYPES[OTHER_BONUS_TYPES.ACCOUNTING_AND_OTHER_BONUSES]]: 0,
    [BONUS_STATE_TYPES[BONUS_SYSTEM_BONUS_TYPE]]: 0
  },
  wallets: [],
  activeWallet: {
    baseBalance: 0, // actual balance of active wallet as we got from backend
    bonusBalance: null, // prewager bonus balance we got from bonus system. null - means bonus wallet does not exist
    deposit: null // Initially, the deposit = null, in order to understand when the active wallet was loaded. sum of baseBalance and bonusBalance. If bonusBalance === null -> deposit === baseBalance
  },
  userOptions: {
    sourceOfNotifications: [],
    quickbet: true
  },
  isDefaultRegisteredUser: false,
  isLoggedIn: false,
  isLoggingOut: false,
  bankAccounts: [],
  isShowQuickDeposit: false,
  pepAttributes: [],
  accountStatuses: {},
  userInfoLoaded: false,
  limits: {},
  isWalletCurrencyLoading: false,
  isBettingCurrencyLoading: false,
  isUserDataLoading: false,
  countOfSuccessfulDeposits: 0,
  isPasswordDefined: undefined // password doesn't exist for users authed through social networks (google for now, more to come)
};

const init: Init<UserState> =
  ({ userBtag, DEFAULT_USER_OPTIONS = {} }, ssrState) =>
  (state) => {
    if (ssrState) {
      return {
        ...state,
        ...ssrState,
        settings: {
          ...state.settings,
          ...ssrState.settings
        }
      };
    }

    return pipe(
      when(
        () => userBtag != null,
        set(lensPath(['settings', 'bTag']), parseBTagParam(userBtag as string))
      ),
      over(
        lensPath(['userOptions']),
        mergeRight(DEFAULT_USER_OPTIONS as UserState['userOptions'])
      )
    )(state);
  };

export const useUserStore = createHookStore<UserState>(
  STORE_NAMES.USER,
  initialState,
  undefined,
  init,
  true
);

export const useUserSelector = createUseSelector(useUserStore);
