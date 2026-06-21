import { useCallback, useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { FILTER_ALL_VALUE } from '@namespace/common';
import { useUserPaymentMethodsHistory } from '@namespace/payments-sw';
import { useSearchParams } from '@namespace/router';
import {
  FILTER_FIELDS,
  INITIAL_DATE_FILTER_FIELD_STATE
} from '../../constants';
import { getFilterFieldsConfig } from '../../utils';

const INITIAL_FILTER_STATE = {
  [FILTER_FIELDS.STATUS]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.TYPE]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.WALLET]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.AMOUNT]: FILTER_ALL_VALUE,
  [FILTER_FIELDS.DATE_OPTION_ID]: INITIAL_DATE_FILTER_FIELD_STATE
};

export const useTransactionsFilter = () => {
  const [filter, setFilter] = useState(null);
  const params = useSearchParams();

  const { amountFilterOptions } = useComponentConfig();

  useEffect(() => {
    const initialFilter = isEmpty(params) ? INITIAL_FILTER_STATE : params;
    setFilter(initialFilter);
  }, [params]);

  const usedSidList = useUserPaymentMethodsHistory();

  const getFieldsConfig = useCallback(
    () => getFilterFieldsConfig({ amountFilterOptions, usedSidList }),
    [amountFilterOptions, usedSidList]
  );

  return {
    getFilterFieldsConfig: getFieldsConfig,
    filter,
    setFilter
  };
};
