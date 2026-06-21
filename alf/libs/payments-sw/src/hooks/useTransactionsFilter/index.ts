import { useCallback, useEffect, useMemo, useState } from 'react';
import type { DateTime } from 'luxon';
import { useOtherSettings } from '@namespace/cms';
import { FILTER_ALL_VALUE } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { FILTER_TYPES } from '../../constants/filter';
import { FilterField, FilterType } from '../../types/history';
import { getFilterFieldsConfig } from '../../utils/history';
import { useUserPaymentMethodsHistory } from '../useUserPaymentMethodsHistory';

type AmountFilterFilterOption = {
  value: string;
  label: string;
};

type UseTransactionsFilterParams = {
  amountFilterOptions: AmountFilterFilterOption[];
  type: 'deposit' | 'withdraw';
  filterFields?: FilterField[];
  dateFilterDefaultValue?: {
    startDate?: {
      days: number;
    };
    endDate?: {
      days: number;
    };
  };
  filterType?: FilterType;
};

export type Filter = {
  amount: string;
  dateOptionId: string;
  startDate?: DateTime | null;
  endDate?: DateTime | null;
  status: string;
  wallet: string;
};

const defaultStartDate = { days: 1 };

export const useTransactionsFilter = ({
  amountFilterOptions,
  type,
  filterFields,
  dateFilterDefaultValue = {},
  filterType = FILTER_TYPES.TRANSACTION
}: UseTransactionsFilterParams) => {
  const { t } = useI18n();
  const { payments } = useOtherSettings();

  const minDateFromOffset: number | undefined =
    payments?.[filterType]?.customDateRange?.minDateFromOffset;

  const maxMinDate = useMemo(
    () =>
      minDateFromOffset
        ? {
            seconds: Math.abs(minDateFromOffset)
          }
        : undefined,
    [minDateFromOffset]
  );

  const { startDate = defaultStartDate } = dateFilterDefaultValue;

  const defaultDateOptionId =
    startDate.days === 1 ? '2' : String(startDate.days);

  const initialFilterState = useMemo(() => {
    if (!filterFields) {
      return {
        status: FILTER_ALL_VALUE,
        dateOptionId: defaultDateOptionId,
        wallet: FILTER_ALL_VALUE,
        amount: FILTER_ALL_VALUE
      };
    }

    return filterFields.reduce((acc, field) => {
      if (field === 'dateOptionId') {
        acc.dateOptionId = defaultDateOptionId;
      } else {
        (acc as Record<string, string>)[field] = FILTER_ALL_VALUE;
      }
      return acc;
    }, {} as Partial<Filter>) as Filter;
  }, [defaultDateOptionId, filterFields]);

  const [filter, setFilter] = useState<Filter>(initialFilterState);

  useEffect(() => {
    if (type) {
      setFilter(initialFilterState);
    }
  }, [initialFilterState, type]);

  const usedSidList = useUserPaymentMethodsHistory();

  const getFieldsConfig = useCallback(
    () =>
      getFilterFieldsConfig({
        t,
        usedSidList,
        type,
        fields: filterFields,
        amountFilterOptions,
        maxMinDate,
        defaultDateOptionId
      }),
    [
      amountFilterOptions,
      defaultDateOptionId,
      filterFields,
      maxMinDate,
      t,
      type,
      usedSidList
    ]
  );

  return {
    getFieldsConfig,
    filter,
    setFilter
  };
};
