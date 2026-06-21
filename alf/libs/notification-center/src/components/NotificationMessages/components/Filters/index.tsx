import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { DateSelect, Filter, FILTER_URL_USE_TYPE } from '@namespace/common';
import {
  ALL_FILTER_TYPE,
  CATEGORIES_FILTER_DEFAULT_OPTIONS,
  DATE_FILTER,
  STATUS_FILTER
} from '../../../../constants';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../../../store';
import { FilterData } from '../../../../types';
import { prepareFilterForRequest } from '../../../../utils/prepareFilterForRequest';

import styles from './index.module.css';

const { FETCH_MESSAGES_LIST_DATA } = notificationCenterActions;

export const Filters = ({
  classNames,
  'data-role': dataRole,
  setFilter
}: {
  classNames?: Record<string, string>;
  'data-role': string;
  setFilter: (newFilter: FilterData) => void;
}) => {
  const messagesListPaginationData = useNotificationCenterStore(
    'messagesListPaginationData'
  );
  const { initialLimit } = messagesListPaginationData;
  const { messagesCategoryFilterOptions } = useOtherSettings();
  const {
    filterClassName = '',
    filterDropdownWrapperClassName = '',
    filterButtonClassName = ''
  } = classNames ?? {};

  const onFilterSet = useCallback(
    (newFilter: FilterData) => {
      if (!isEmpty(newFilter)) {
        setFilter(newFilter);

        FETCH_MESSAGES_LIST_DATA({
          filter: prepareFilterForRequest(newFilter),
          pagination: {
            limit: initialLimit,
            offset: 0
          }
        });
      }
    },
    [initialLimit, setFilter]
  );

  return (
    <Filter
      onSet={onFilterSet}
      classNames={{
        filterButtonClassName: styles.filterButton,
        controlWrapperClassName: filterDropdownWrapperClassName,
        applyBtnClassName: filterButtonClassName,
        filterClassName
      }}
      updateUrlBy={FILTER_URL_USE_TYPE.REPLACE}
      data-role={dataRole}
      filterConfig={[
        {
          label: 'web.personaloffice.messages.filters.category.title',
          key: 'category',
          options:
            messagesCategoryFilterOptions || CATEGORIES_FILTER_DEFAULT_OPTIONS,
          defaultValue: ALL_FILTER_TYPE
        },
        {
          label: 'web.personaloffice.messages.filters.dates.title',
          key: 'dateOptionId',
          options: DATE_FILTER,
          defaultValue: '90',
          Component: DateSelect,
          componentProps: {
            isWithDateRange: true,
            maxMinDate: { days: 90 },
            defaultDateRange: '90'
          }
        },
        {
          label: 'web.personaloffice.messages.filters.status.title',
          key: 'status',
          options: STATUS_FILTER,
          defaultValue: ALL_FILTER_TYPE
        }
      ]}
    />
  );
};
