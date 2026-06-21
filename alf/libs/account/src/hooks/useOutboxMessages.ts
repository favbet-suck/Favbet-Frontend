import { useCallback, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import {
  FILTER_ALL_VALUE,
  getDateOptionIdDates,
  useFilter
} from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { getOutboxMessages } from '../api/mailBox';
import { MESSAGE_TYPES } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import type { MailMessage } from '../store/mailBox/types/types';

type FilterChange = {
  value?: string | number;
  startDate?: string;
  endDate?: string;
  dateOptionId?: string | number;
  [key: string]: unknown;
};

type MailMessageWithDate = MailMessage & {
  dtSesent?: string;
};

export const useOutboxMessages = () => {
  const { isMobile } = useDeviceStore();
  const { f } = useI18n();

  const DATE_FORMATS_TYPES = f.getFormats();
  const defaultFilter = {
    pageSize: 10,
    activePage: 1,
    startDate: f
      .getDateTime({ customTimezone: 'UTC' })
      .startOf('day')
      .minus({ days: 1000 })
      .toFormat(DATE_FORMATS_TYPES.API),
    endDate: f
      .getDateTime({ customTimezone: 'UTC' })
      .plus({ days: 1 })
      .toFormat(DATE_FORMATS_TYPES.API),
    dateOptionId: FILTER_ALL_VALUE
  };

  const { filter, setPage, onFilterChange } = useFilter(defaultFilter, false);
  const userId = useUserStore('id');

  const mailBoxState = useMailBoxStore();
  const {
    isSelectedAllOutboxMessages,
    selectedOutboxMessages,
    outboxMessages = [],
    outboxMessagesList
  } = mailBoxState;
  const {
    FETCH_MESSAGES,
    SET_SELECTED_OUTBOX_MESSAGES,
    SET_OUTBOX_MESSAGES_LIST,
    DELETE_MESSAGES,
    SET_TOTAL_PAGES
  } = mailBoxActions;
  const { pageSize, currentPage } = filter;

  const getFormatedMessageDate = (time: string) =>
    f.getDateTime({
      date: time.split('.')[0],
      format: DATE_FORMATS_TYPES.API_WITH_TIME
    });

  const handleFilterChange = useCallback(
    (newFilter: FilterChange) => {
      if (newFilter.value !== undefined) {
        const { startDate, endDate } = getDateOptionIdDates(newFilter.value);

        onFilterChange({
          dateOptionId: newFilter.value,
          startDate: startDate?.toFormat(DATE_FORMATS_TYPES.API),
          endDate: endDate?.toFormat(DATE_FORMATS_TYPES.API)
        });
      } else {
        onFilterChange(newFilter);
      }
    },
    [onFilterChange, DATE_FORMATS_TYPES.API]
  );

  useEffect(() => {
    if (userId) {
      FETCH_MESSAGES(
        getOutboxMessages as (userId: number) => Promise<MailMessage[]>,
        userId,
        MESSAGE_TYPES.OUTBOX
      );
    }

    return () => {
      SET_OUTBOX_MESSAGES_LIST([]);
      SET_TOTAL_PAGES(1);
    };
  }, [userId]);

  useEffect(() => {
    let bufList = outboxMessages ?? [];
    const start = 0;
    const stop = pageSize * currentPage;

    const sortByDate = (a: MailMessageWithDate, b: MailMessageWithDate) =>
      (getFormatedMessageDate(b.dtSesent as string)?.toMillis() || 0) -
      (getFormatedMessageDate(a.dtSesent as string)?.toMillis() || 0);
    bufList?.sort(sortByDate);

    if (!isEmpty(filter) && filter.dateOptionId !== FILTER_ALL_VALUE) {
      const startTime = new Date(filter.startDate as string).getTime();
      const endTime = new Date(filter.endDate as string).getTime();

      bufList = bufList.filter(({ dtSesent }: MailMessageWithDate) => {
        const messageTime = getFormatedMessageDate(dtSesent as string)
          .toJSDate()
          .getTime();
        return messageTime >= startTime && messageTime <= endTime;
      });
    }
    SET_OUTBOX_MESSAGES_LIST(bufList.slice(start, stop));
    SET_TOTAL_PAGES(Math.ceil(bufList.length / pageSize));
  }, [currentPage, f, isMobile, pageSize, filter, outboxMessages]);

  const toggleSelectAll = useCallback(() => {
    const choosedMessages = isSelectedAllOutboxMessages
      ? []
      : outboxMessagesList.map(({ id }: { id: number }) => id);

    SET_SELECTED_OUTBOX_MESSAGES(choosedMessages);
  }, [isSelectedAllOutboxMessages, outboxMessagesList]);

  const onDelete = useCallback(() => {
    DELETE_MESSAGES(userId, selectedOutboxMessages, MESSAGE_TYPES.OUTBOX);
  }, [userId, selectedOutboxMessages]);

  return {
    ...mailBoxState,
    filter,
    onFilterChange: handleFilterChange,
    setPage,
    toggleSelectAll,
    onDelete
  };
};
