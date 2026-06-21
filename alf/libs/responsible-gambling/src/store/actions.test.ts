import type { BaseStore } from '@namespace/helpers-store';
import { getLimits, getRestAPILimiTypes, setLimit } from '../api/limits';
import { LIMIT_TYPES } from '../constants';
import type { ResponsibleGamblingState } from '../types';
import { actionsCreator } from './actions';
import {
  limitInitialState,
  limitsDataInitialState,
  STORE_PROPS
} from './constants';

// Mock API functions
jest.mock('../api/limits', () => ({
  ...jest.requireActual('../api/limits'),
  getLimits: jest.fn(),
  setLimit: jest.fn()
}));

const mockedGetLimits = getLimits as jest.MockedFunction<typeof getLimits>;
const mockedSetLimit = setLimit as jest.MockedFunction<typeof setLimit>;

describe('libs/responsible-gambling/src/store/actions', () => {
  let setState: jest.Mock;
  let getState: jest.Mock<ResponsibleGamblingState>;
  let actions: ReturnType<typeof actionsCreator>;

  beforeEach(() => {
    jest.clearAllMocks();
    setState = jest.fn();
    const mockState: ResponsibleGamblingState = {
      [STORE_PROPS.BET_LIMIT]: limitInitialState,
      [STORE_PROPS.LOSS_LIMIT]: limitInitialState,
      [STORE_PROPS.DEPOSIT_LIMIT]: limitInitialState,
      [STORE_PROPS.DEPOSIT_MULTI_PERIOD_LIMIT]: limitInitialState,
      [STORE_PROPS.GAME_ACTIVITY_MULTI_PERIOD_LIMIT]: limitInitialState,
      [STORE_PROPS.LIMITS_DATA]: limitsDataInitialState
    };
    getState = jest.fn<ResponsibleGamblingState, []>(() => mockState);

    actions = actionsCreator({
      setState,
      getState
    } as unknown as BaseStore<ResponsibleGamblingState>);
  });

  describe('FETCH_LIMITS', () => {
    it('should call "getLimits" API when limits are fetched', async () => {
      const CURRENT_LIMIT = {
        period: 86400,
        activeTill: null,
        activeSince: 1741718170,
        amount: 11111111
      };
      const mockResponse = {
        data: {
          maxBet: [CURRENT_LIMIT],
          maxLoss: [],
          exclusionTracking: [],
          reportInterval: [],
          maxDeposit: [],
          gameActivity: [],
          depositMultiPeriod: [],
          gameActivityMultiPeriod: []
        }
      };

      mockedGetLimits.mockResolvedValue(mockResponse);

      await actions.FETCH_LIMITS();

      expect(mockedGetLimits).toHaveBeenCalledWith({
        types: [
          LIMIT_TYPES.SELF_EXCLUSION,
          LIMIT_TYPES.REALITY_CHECK,
          LIMIT_TYPES.BET_LIMIT,
          LIMIT_TYPES.LOSS_LIMIT,
          LIMIT_TYPES.DEPOSIT_LIMIT
        ].map(getRestAPILimiTypes)
      });
    });

    it('should update state when limits are fetched', async () => {
      const CURRENT_LIMIT = {
        id: 1,
        period: 86400,
        activeTill: null,
        activeSince: 1741718170,
        amount: 11111111,
        periodEndDt: 1761718570
      };
      const mockResponse = {
        data: {
          maxBet: [CURRENT_LIMIT],
          maxLoss: [],
          exclusionTracking: [],
          reportInterval: [],
          maxDeposit: [],
          gameActivity: [],
          depositMultiPeriod: [],
          gameActivityMultiPeriod: []
        }
      };

      mockedGetLimits.mockResolvedValue(mockResponse);

      await actions.FETCH_LIMITS();

      const expectedParams = {
        [LIMIT_TYPES.BET_LIMIT]: {
          isLoaded: true,
          isFormEnabled: false,
          isEdit: false,
          isSaving: false,
          isFutureLimitEdit: false,
          isShowFuture: false,
          current: {
            activeSince: 1741718170,
            activeTill: null,
            id: 1,
            amount: 11111111,
            period: 'day',
            periodEndDt: 1761718570
          }
        },
        [LIMIT_TYPES.LOSS_LIMIT]: {
          ...limitInitialState,
          isLoaded: true
        },
        [LIMIT_TYPES.DEPOSIT_LIMIT]: {
          ...limitInitialState,
          isLoaded: true
        },
        [STORE_PROPS.LIMITS_DATA]: {
          isLoaded: true,
          isLoading: false,
          [LIMIT_TYPES.DEPOSIT_LIMIT]: [],
          [LIMIT_TYPES.SELF_EXCLUSION]: [],
          [LIMIT_TYPES.REALITY_CHECK]: [{ period: [] }],
          [LIMIT_TYPES.GAME_ACTIVITY]: [],
          [LIMIT_TYPES.DEPOSIT_MULTI_PERIOD]: [],
          [LIMIT_TYPES.GAME_ACTIVITY_MULTI_PERIOD]: []
        }
      };

      expect(setState).toHaveBeenCalledWith(expectedParams);
    });
  });

  describe('SET_LIMIT', () => {
    it('should call setLimit API with correct parameters', async () => {
      const payload = {
        actualAmount: 100,
        futureAmount: 200,
        actualPeriod: 86400,
        futurePeriod: 96400
      };
      const CURRENT_LIMIT = {
        period: 86400,
        activeTill: null,
        activeSince: 1741718170,
        amount: 11111111
      };
      const mockResponse = [CURRENT_LIMIT];
      const onError = jest.fn();

      mockedSetLimit.mockResolvedValue(mockResponse);

      await actions.SET_LIMIT({
        limitType: LIMIT_TYPES.BET_LIMIT,
        payload,
        onError
      });

      const expectedParam = {
        amount: 100,
        period: 86400,
        futureAmount: 200,
        futurePeriod: 96400
      };

      expect(mockedSetLimit).toHaveBeenCalledWith(
        LIMIT_TYPES.BET_LIMIT,
        expectedParam
      );
    });

    it('should update state when limit is set successfully', async () => {
      const payload = {
        actualAmount: 100,
        futureAmount: 200,
        actualPeriod: 'weekly',
        futurePeriod: 'monthly'
      };
      const onError = jest.fn();

      await actions.SET_LIMIT({
        limitType: LIMIT_TYPES.BET_LIMIT,
        payload,
        onError
      });

      expect(setState).toHaveBeenCalled();
    });

    it('should handle errors in SET_LIMIT', async () => {
      mockedSetLimit.mockRejectedValue(new Error('Socket error'));
      const onError = jest.fn();

      await actions.SET_LIMIT({
        limitType: LIMIT_TYPES.BET_LIMIT,
        payload: {
          actualAmount: 100,
          actualPeriod: 'day'
        },
        onError
      });

      expect(setState).not.toHaveBeenCalled();
    });
  });
});
