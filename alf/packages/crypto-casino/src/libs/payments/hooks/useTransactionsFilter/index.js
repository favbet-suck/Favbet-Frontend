import { useCallback, useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { FILTER_ALL_VALUE } from '@namespace/common';
import { useSearchParams } from '@namespace/router';
import {
  FILTER_FIELDS,
  INITIAL_DATE_FILTER_FIELD_STATE
} from '../../constants';
import { createOption, getFilterFieldsConfig } from '../../utils';
import { useGetRecentCurrencies } from '../useGetRecentCurrencies';

const INITIAL_FILTER_STATE = {
  [FILTER_FIELDS.STATUS]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.TYPE]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.CURRENCY]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.DATE_OPTION_ID]: INITIAL_DATE_FILTER_FIELD_STATE
};

export const useTransactionsFilter = () => {
  const [filter, setFilter] = useState(null);
  const params = useSearchParams();

  useEffect(() => {
    const initialFilter = isEmpty(params) ? INITIAL_FILTER_STATE : params;
    setFilter(initialFilter);
  }, [params]);

  const recentCurrencies = useGetRecentCurrencies();

  const getFieldsConfig = useCallback(
    () => getFilterFieldsConfig(recentCurrencies.map(createOption)),
    [recentCurrencies]
  );

  return {
    getFilterFieldsConfig: getFieldsConfig,
    filter,
    setFilter
  };
};
