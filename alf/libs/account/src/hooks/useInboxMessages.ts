import { useCallback, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import {
  FILTER_ALL_VALUE,
  getDateOptionIdDates,
  useFilter
} from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { getInboxCounter } from '@namespace/user';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { MESSAGE_TYPES } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import type { MailMessage } from '../store/mailBox/types/types';
import { useGetMessages } from './useGetMessages';

type UseInboxMessagesOptions = {
  skipFetching?: boolean;
};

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

const { SET_MESSAGES_COUNT } = userActions;

export const useInboxMessages = ({
  skipFetching = false
}: UseInboxMessagesOptions = {}) => {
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
    isSelectedAllInboxMessages,
    selectedInboxMessages,
    inboxMessages = [],
    inboxMessagesList
  } = mailBoxState;
  const {
    SET_SELECTED_INBOX_MESSAGES,
    SET_INBOX_MESSAGES_LIST,
    DELETE_MESSAGES,
    CHECK_UNREAD,
    SET_TOTAL_PAGES
  } = mailBoxActions;
  const { pageSize, currentPage } = filter;

  useGetMessages({ skip: skipFetching });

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
    return () => {
      SET_INBOX_MESSAGES_LIST([]);
      SET_TOTAL_PAGES(1);
    };
  }, [userId, SET_INBOX_MESSAGES_LIST, SET_TOTAL_PAGES]);

  useEffect(() => {
    let bufList: MailMessageWithDate[] = inboxMessages ?? [];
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
    SET_INBOX_MESSAGES_LIST(bufList.slice(start, stop));
    SET_TOTAL_PAGES(Math.ceil(bufList.length / pageSize));
  }, [currentPage, f, isMobile, pageSize, filter, inboxMessages]);

  const toggleSelectAll = useCallback(() => {
    const choosedMessages = isSelectedAllInboxMessages
      ? []
      : inboxMessagesList.map(({ id }: { id: number }) => id);

    SET_SELECTED_INBOX_MESSAGES(choosedMessages);
  }, [isSelectedAllInboxMessages, selectedInboxMessages, inboxMessagesList]);

  const updateMessagesCount = useCallback(async () => {
    const unreadMessages = (await getInboxCounter(userId)) || 0;

    SET_MESSAGES_COUNT(unreadMessages);
  }, []);

  const onDelete = useCallback(async () => {
    await DELETE_MESSAGES(userId, selectedInboxMessages, MESSAGE_TYPES.INBOX);
    await updateMessagesCount();
  }, [DELETE_MESSAGES, updateMessagesCount, userId, selectedInboxMessages]);

  const onSetUnread = useCallback(async () => {
    await CHECK_UNREAD(userId, selectedInboxMessages);
    await updateMessagesCount();
  }, [updateMessagesCount, userId, selectedInboxMessages]);

  return {
    ...mailBoxState,
    filter,
    onFilterChange: handleFilterChange,
    setPage,
    toggleSelectAll,
    onDelete,
    onSetUnread
  };
};
