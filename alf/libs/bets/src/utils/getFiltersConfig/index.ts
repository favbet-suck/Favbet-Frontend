import { ComponentType } from 'react';
import { DATE_FILTER, DateSelect, FILTER_ALL_VALUE } from '@namespace/common';
import {
  BET_TYPES,
  BETS_STATUS_FILTER,
  BETS_TYPE_FILTER,
  SIMPLE_BETS_TYPE_FILTER
} from '../../constants';

const filterList = [
  'dateOptionId',
  'resultStatus',
  'cardType',
  'cardIn',
  'cardOut'
];

type FilterOption = {
  value: string | number;
  label: string;
};

type MaxMinDate = {
  days?: number;
  years?: number;
};

type FilterConfig = {
  label: string;
  key: string;
  defaultValue?: string | number;
  options: FilterOption[];
  Component?: ComponentType<Record<string, unknown>>;
  componentProps?: Record<string, unknown>;
};

type FiltersConfigParams = {
  dateFilter?: FilterOption[];
  amountFilter?: FilterOption[];
  payoutFilter?: FilterOption[];
  filterList?: string[];
  maxMinDate?: MaxMinDate;
};

export const getFiltersConfig = ({
  dateFilter,
  amountFilter,
  payoutFilter,
  filterList: filterListProps = filterList,
  maxMinDate
}: FiltersConfigParams): FilterConfig[] => {
  const defaultFilters: Record<string, FilterConfig> = {
    dateOptionId: {
      label: 'bets.betsSport.filter.dateRange',
      key: 'dateOptionId',
      defaultValue: '2',
      options: dateFilter || DATE_FILTER,
      Component: DateSelect,
      componentProps: { isWithDateRange: true, maxMinDate }
    },
    resultStatus: {
      label: 'bets.betsSport.filter.status',
      key: 'resultStatus',
      defaultValue: FILTER_ALL_VALUE,
      options: BETS_STATUS_FILTER
    },
    cardType: {
      label: 'bets.betsSport.filter.bidType',
      key: 'cardType',
      defaultValue: String(BET_TYPES.ALL),
      options: BETS_TYPE_FILTER
    },
    simpleCardType: {
      label: 'bets.betsSport.filter.bidType',
      key: 'cardType',
      options: SIMPLE_BETS_TYPE_FILTER
    },
    cardIn: {
      label: 'bets.betsSport.filter.amount',
      key: 'cardIn',
      defaultValue: FILTER_ALL_VALUE,
      options: [
        {
          value: FILTER_ALL_VALUE,
          label: 'personalOffice.filter.options.betsSport.bets.all'
        },
        ...(amountFilter ?? [])
      ]
    },
    cardOut: {
      label: 'bets.betsSport.filter.payout',
      key: 'cardOut',
      defaultValue: FILTER_ALL_VALUE,
      options: [
        {
          value: FILTER_ALL_VALUE,
          label: 'personalOffice.filter.options.betsSport.payout.all'
        },
        ...(payoutFilter ?? [])
      ]
    }
  };

  return filterListProps.reduce<FilterConfig[]>((acc, key) => {
    if (defaultFilters[key]) {
      acc.push(defaultFilters[key]);
    }
    return acc;
  }, []);
};
