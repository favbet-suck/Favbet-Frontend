import { useCallback, useEffect, useReducer, useState } from 'react';
import { isEmpty, isNull } from 'lodash-es';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  getBonusesHistory,
  getDepositHistory,
  getWithdrawHistory
} from '../../api/history';
import { GetHistoryParams } from '../../api/history/types';
import {
  setAddHistoryAction,
  setDataTypeAction,
  setIsErrorAction,
  setIsFetchingAction,
  setResetHistoryAction,
  setUpdateHistoryAction
} from '../../store/history/actions';
import {
  historyReducer,
  initialHistoryData
} from '../../store/history/reducer';
import { ApiError } from '../../types/apiError';
import { formatErrorMessage } from '../../utils';
import { Filter } from '../useTransactionsFilter';

const TYPES_CALLBACK = {
  deposit: getDepositHistory,
  withdraw: getWithdrawHistory,
  bonuses: getBonusesHistory
};

export const useTransactionHistory = (
  filter: Filter,
  type: 'deposit' | 'withdraw' | 'bonuses'
) => {
  const [appliedFilterData, setAppliedFilterData] = useState<Filter | null>(
    null
  );

  const { t } = useI18n();
  const { errorNotification } = useNotifications();

  const getHistoryByType = TYPES_CALLBACK[type];
  const [
    { data, isFetching, isFetchingError, page, totalPages, dataType },
    historyDispatch
  ] = useReducer(historyReducer, initialHistoryData);

  const resetHistory = useCallback(
    () => historyDispatch(setResetHistoryAction()),
    []
  );

  const getDataRequest = useCallback(() => {
    if (!isEmpty(filter)) {
      historyDispatch(setIsErrorAction(false));
      historyDispatch(setIsFetchingAction());
      historyDispatch(setDataTypeAction(type));

      const reqParams: GetHistoryParams = {
        page: (page ?? 0) + 1,
        ...filter
      };

      return getHistoryByType(reqParams);
    }
    return Promise.resolve(initialHistoryData);
  }, [filter, getHistoryByType, page, type]);

  const handleError = useCallback(
    (error: ApiError) => {
      const { errorCode } = error;
      errorNotification(t(formatErrorMessage(errorCode)));
      historyDispatch(setIsErrorAction());
      historyDispatch(setIsFetchingAction(false));
    },
    [errorNotification, t]
  );

  const getHistory = useCallback(() => {
    getDataRequest()
      .then((response) => {
        historyDispatch(setAddHistoryAction(response));
      })
      .catch(handleError);
  }, [getDataRequest, handleError]);

  const updateHistory = useCallback(() => {
    getDataRequest()
      .then((response) => {
        historyDispatch(setUpdateHistoryAction(response));
      })
      .catch(handleError);
  }, [getDataRequest, handleError]);

  const requestHistory = page ? updateHistory : getHistory;

  useEffect(() => {
    if (type !== dataType) {
      resetHistory();
    }
  }, [dataType, type]);

  useEffect(() => {
    if (
      !page &&
      !isFetching &&
      !isFetchingError &&
      !isNull(appliedFilterData)
    ) {
      requestHistory();
    }
  }, [isFetching, isFetchingError, page, requestHistory, appliedFilterData]);

  return {
    data,
    page,
    totalPages,
    requestHistory,
    resetHistory,
    dataType,
    isFetching,
    isFetchingError,
    setAppliedFilterData
  };
};
