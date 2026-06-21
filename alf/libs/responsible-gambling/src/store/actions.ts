import { camelize } from 'humps';
import { omit, pick } from 'lodash-es';
import { asyncAttempt } from '@namespace/helpers';
import type { BaseStore } from '@namespace/helpers-store';
import {
  BodyTypesByMainTypes,
  getLimits,
  getRestAPILimiTypes,
  ResponseTypesByMainTypes,
  setLimit,
  setLimits
} from '../api/limits';
import { unsetLimits } from '../api/limits/unsetLimits';
import { parseRestApiResponse } from '../api/limits/utils/parseRestApiResponse';
import { LIMIT_TYPES } from '../constants';
import type {
  LimitState,
  LimitStateItem,
  MAIN_TYPES,
  ParseRestApiResponseData,
  ResponsibleGamblingLimitKey,
  ResponsibleGamblingState
} from '../types';
import { getLimitPeriod } from '../utils/getLimitPeriod';
import {
  limitInitialState,
  limitsDataInitialState,
  STORE_PROPS
} from './constants';
import { useResponsibleGamblingStore } from './store';

type LimitApiItem = {
  activeSince?: string | number | null;
  activeTill?: string | number | null;
  amount?: number | string;
  id?: string | number | null;
  availableAmount?: number | string;
  periodEndDt?: string | number | null;
  period?: string | number;
};

type SetLimitsPayload = {
  type: MAIN_TYPES;
  data: object;
  successCallback: () => void;
  errorCallback: () => void;
};

type SetLimitPayload = {
  actualAmount?: number | string;
  futureAmount?: number | string;
  futurePeriod?: number | string;
  actualPeriod?: number | string;
};

type SetLimitStatePayload = [LimitApiItem?, LimitApiItem?] | LimitApiItem[];

const LIMIT_PROPS_LIST: Array<keyof LimitApiItem> = [
  'activeSince',
  'activeTill',
  'amount',
  'id',
  'availableAmount',
  'periodEndDt'
];

const toLimitState = (data: LimitApiItem): LimitStateItem => {
  return {
    ...(pick(data, LIMIT_PROPS_LIST) as LimitStateItem),
    period: getLimitPeriod(data.period)
  };
};

export const updateLimitByType = (
  data: LimitApiItem[],
  state: ResponsibleGamblingState,
  limitType: ResponsibleGamblingLimitKey
): LimitState => {
  const isLimitsEmpty = !data.length;
  const newLimitTypeState = {
    ...state[limitType],
    isLoaded: true
  };

  if (!isLimitsEmpty) {
    const [current, future] = data;

    if (current) {
      newLimitTypeState.current = toLimitState(current);
    }

    if (future) {
      newLimitTypeState.future = toLimitState(future);
    }
  }

  return withMaybeFuture(newLimitTypeState);
};

const withMaybeFuture = (state: LimitState): LimitState => {
  let newState = { ...state };

  const { future, isFutureLimitEdit } = state;
  const isFutureLimitExist = Boolean(future?.id);
  const isFutureLimitedCancelled = Boolean(future?.activeTill);
  const shouldKeepFuture =
    isFutureLimitExist && !isFutureLimitedCancelled && !isFutureLimitEdit;

  if (!shouldKeepFuture) {
    newState = omit(newState, 'future');
  }

  return newState;
};

const toLimitItems = (data: unknown): LimitApiItem[] =>
  Array.isArray(data) ? (data as LimitApiItem[]) : [];

export const actionsCreator = ({
  setState,
  getState
}: BaseStore<ResponsibleGamblingState>) => {
  const setLimitState = ({
    limitType,
    payload
  }: {
    limitType: ResponsibleGamblingLimitKey;
    payload: SetLimitStatePayload;
  }) => {
    const [current, future] = payload;
    const state = getState();

    setState({
      [limitType]: withMaybeFuture({
        ...state[limitType],
        current: current ? toLimitState(current) : null,
        future: future ? toLimitState(future) : null
      })
    });
  };

  return {
    FETCH_LIMITS: async () => {
      const state = getState();
      const response = await getLimits({
        types: [
          LIMIT_TYPES.SELF_EXCLUSION,
          LIMIT_TYPES.REALITY_CHECK,
          LIMIT_TYPES.BET_LIMIT,
          LIMIT_TYPES.LOSS_LIMIT,
          LIMIT_TYPES.DEPOSIT_LIMIT
        ].map(getRestAPILimiTypes)
      });

      const limitsData = parseRestApiResponse(response.data);
      const betLimit = toLimitItems(limitsData.betLimit);
      const lossLimit = toLimitItems(limitsData.lossLimit);
      const depositLimit = toLimitItems(limitsData.depositLimit);
      const data = omit(limitsData, ['betLimit', 'lossLimit']);

      setState({
        [STORE_PROPS.BET_LIMIT]: updateLimitByType(
          betLimit,
          state,
          STORE_PROPS.BET_LIMIT
        ),
        [STORE_PROPS.LOSS_LIMIT]: updateLimitByType(
          lossLimit,
          state,
          STORE_PROPS.LOSS_LIMIT
        ),
        [STORE_PROPS.DEPOSIT_LIMIT]: updateLimitByType(
          depositLimit,
          state,
          STORE_PROPS.DEPOSIT_LIMIT
        ),
        [STORE_PROPS.LIMITS_DATA]: {
          ...state[STORE_PROPS.LIMITS_DATA],
          isLoaded: true,
          ...((data as Partial<
            ResponsibleGamblingState[typeof STORE_PROPS.LIMITS_DATA]
          >) || {})
        }
      });
    },

    SET_LIMITS: async ({
      type,
      data,
      successCallback,
      errorCallback
    }: SetLimitsPayload) => {
      const updateLimitsData = (
        updates: Partial<
          ResponsibleGamblingState[typeof STORE_PROPS.LIMITS_DATA]
        >
      ) => {
        const currentState = getState();
        setState({
          [STORE_PROPS.LIMITS_DATA]: {
            ...currentState[STORE_PROPS.LIMITS_DATA],
            ...updates
          }
        });
      };

      updateLimitsData({ isLoading: true });

      const bodyType = BodyTypesByMainTypes[type];
      const [error, response] = await asyncAttempt(setLimits, [
        {
          ...data,
          type: bodyType
        }
      ]);
      const typedResponse = response as { data: Record<string, unknown> };

      if (error) {
        errorCallback();
        updateLimitsData({ isLoading: false });
        return;
      }

      successCallback();
      const responseType = camelize(ResponseTypesByMainTypes[type]);
      const toValidResponse = {
        [responseType]: typedResponse.data[responseType]
      } as ParseRestApiResponseData;

      const limitsData = parseRestApiResponse(toValidResponse);

      updateLimitsData({
        ...((limitsData as Partial<
          ResponsibleGamblingState[typeof STORE_PROPS.LIMITS_DATA]
        >) || {}),
        isLoading: false
      });
    },

    SET_IS_FORM_ENABLED: ({
      limitType,
      isFormEnabled
    }: {
      limitType: ResponsibleGamblingLimitKey;
      isFormEnabled: boolean;
    }) => {
      const state = getState();

      setState({ [limitType]: { ...state[limitType], isFormEnabled } });
    },

    SET_LIMIT: async ({
      limitType,
      payload,
      onError
    }: {
      limitType: MAIN_TYPES;
      payload: SetLimitPayload;
      onError: (error: unknown) => void;
    }) => {
      const { actualAmount, futureAmount, futurePeriod, actualPeriod } =
        payload;
      const data = {
        amount: actualAmount,
        period: actualPeriod,
        futureAmount,
        futurePeriod
      };

      const [error, response] = await asyncAttempt(setLimit, limitType, data);
      const responseLimits = toLimitItems(response);
      const isLimitsEmpty = !responseLimits.length;

      if (error) {
        onError(error);
        return;
      }

      if (isLimitsEmpty) {
        return;
      }

      setLimitState({
        limitType: limitType as ResponsibleGamblingLimitKey,
        payload: responseLimits
      });
    },

    CANCEL_LIMIT: async ({
      limitType,
      onError
    }: {
      limitType: ResponsibleGamblingLimitKey;
      onError: (error: unknown) => void;
    }) => {
      const state = getState();
      const currentLimitState = state[limitType];
      const limitId =
        currentLimitState.future?.id ?? currentLimitState.current?.id;

      if (!limitId) {
        onError(new Error('No limit ID available to cancel'));
        return;
      }

      const data = [
        {
          id: Number(limitId),
          type: getRestAPILimiTypes(limitType)
        }
      ];

      const [error, response] = await asyncAttempt(unsetLimits, data);

      if (error) {
        onError(error);
        return;
      }

      const validLimits = parseRestApiResponse(response.data);

      if (!validLimits[limitType]) {
        onError(
          new Error('Unexpected response structure from unsetLimits API')
        );
        return;
      }

      setLimitState({
        limitType,
        payload: toLimitItems(validLimits[limitType])
      });
    },

    CLEAR_LIMIT_STATE: () => {
      setState({
        [STORE_PROPS.BET_LIMIT]: limitInitialState,
        [STORE_PROPS.LOSS_LIMIT]: limitInitialState,
        [STORE_PROPS.DEPOSIT_LIMIT]: limitInitialState,
        [STORE_PROPS.DEPOSIT_MULTI_PERIOD_LIMIT]: limitInitialState,
        [STORE_PROPS.GAME_ACTIVITY_MULTI_PERIOD_LIMIT]: limitInitialState,
        [STORE_PROPS.LIMITS_DATA]: limitsDataInitialState
      });
    },

    SET_IS_EDIT: ({
      limitType,
      isEdit
    }: {
      limitType: ResponsibleGamblingLimitKey;
      isEdit: boolean;
    }) => {
      const state = getState();

      setState({ [limitType]: { ...state[limitType], isEdit } });
    },

    SET_IS_FUTURE_LIMIT_EDIT: ({
      limitType,
      isEdit
    }: {
      limitType: ResponsibleGamblingLimitKey;
      isEdit: boolean;
    }) => {
      const state = getState();

      setState({
        [limitType]: { ...state[limitType], isFutureLimitEdit: isEdit }
      });
    },

    SET_IS_SHOW_FUTURE: ({
      limitType,
      isShowFuture
    }: {
      limitType: ResponsibleGamblingLimitKey;
      isShowFuture: boolean;
    }) => {
      const state = getState();

      setState({
        [limitType]: { ...state[limitType], isShowFuture }
      });
    }
  };
};

export const responsibleGamblingActions = actionsCreator(
  useResponsibleGamblingStore
);
