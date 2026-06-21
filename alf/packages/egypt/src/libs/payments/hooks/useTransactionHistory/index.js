import { useCallback, useEffect, useState } from 'react';
import { isEmpty, isNull, omitBy } from 'lodash-es';
import { equals } from 'ramda';
import { asyncAttempt } from '@namespace/helpers';
import { getRecentHistory } from '../../api';
import { mapUiFilterToApiParams } from '../../utils';

export const useTransactionHistory = (filter) => {
  const [isFetching, setIsFetching] = useState(false);
  const [data, setData] = useState(null);
  const [nextPageData, setNextPageData] = useState(null);
  const [appliedFilter, setAppliedFilter] = useState(filter);

  const requestHistory = useCallback(
    async (currentFilter) => {
      setIsFetching(true);
      const uiFilter = currentFilter || appliedFilter;
      const isInitialRequest = Boolean(currentFilter);
      const nextPageParams = isInitialRequest ? {} : nextPageData;

      const params = mapUiFilterToApiParams(uiFilter, nextPageParams);
      const [error, result = {}] = await asyncAttempt(getRecentHistory, params);
      const { data: historyData = {} } = result;
      const { operations = [], nextPageArgs = null } = historyData;
      setData((prevData) =>
        isInitialRequest ? operations : [...prevData, ...operations]
      );
      setNextPageData(nextPageArgs && omitBy(nextPageArgs, isNull));
      if (error) {
        console.warn(error);
      }
      setIsFetching(false);
    },
    [nextPageData, appliedFilter]
  );

  const resetHistory = () => {
    setData(null);
    setNextPageData(null);
  };

  useEffect(() => {
    if (!isFetching && !data && Boolean(filter)) {
      setAppliedFilter(filter);
      requestHistory(filter);
    }
  }, [requestHistory, isFetching, data, filter]);

  useEffect(() => {
    if (Boolean(appliedFilter) && !equals(filter, appliedFilter)) {
      resetHistory();
      setAppliedFilter(filter);
      requestHistory(filter);
    }
  }, [appliedFilter, filter, requestHistory]);

  return {
    data,
    isLastPage: isEmpty(nextPageData),
    requestHistory,
    isFetching
  };
};
