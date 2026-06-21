import { useCallback, useEffect, useState } from 'react';
import { isEmpty, isNil, omitBy } from 'lodash-es';
import { equals } from 'ramda';
import { asyncAttempt } from '@namespace/helpers';
import { useBettingCurrency } from '@namespace/user/src/store';
import { getRecentHistory } from '../../api';
import { mapUiFilterToApiParams } from '../../utils';

export const useTransactionHistory = (filter) => {
  const bettingCurrency = useBettingCurrency();
  const [isFetching, setIsFetching] = useState(false);
  const [data, setData] = useState(null);
  const [nextPageData, setNextPageData] = useState(null);
  const [appliedFilter, setAppliedFilter] = useState(filter);
  const [appliedFiatCurrency, setAppliedFiatCurrency] =
    useState(bettingCurrency);

  const requestHistory = useCallback(
    async (currentFilter, fiatCurrency = bettingCurrency) => {
      setIsFetching(true);
      const uiFilter = currentFilter || appliedFilter;
      const isInitialRequest = Boolean(currentFilter);
      const nextPageParams = isInitialRequest
        ? {}
        : omitBy(nextPageData, isNil);

      const params = mapUiFilterToApiParams(uiFilter, nextPageParams);
      const reqParams = { ...params, currency_extra: fiatCurrency };
      const [error, result = {}] = await asyncAttempt(
        getRecentHistory,
        reqParams
      );
      const { data: historyData = {} } = result;
      const { operations = [], nextPageArgs = null } = historyData;
      setData((prevData) =>
        isInitialRequest ? operations : [...prevData, ...operations]
      );
      setNextPageData(nextPageArgs);
      if (error) {
        console.warn(error);
      }
      setIsFetching(false);
    },
    [bettingCurrency, nextPageData, appliedFilter]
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

  useEffect(() => {
    if (bettingCurrency !== appliedFiatCurrency) {
      resetHistory();
      setAppliedFiatCurrency(bettingCurrency);
      requestHistory(appliedFilter, bettingCurrency);
    }
  }, [appliedFiatCurrency, appliedFilter, bettingCurrency, requestHistory]);

  return {
    data,
    isLastPage: isEmpty(nextPageData),
    requestHistory,
    isFetching
  };
};
