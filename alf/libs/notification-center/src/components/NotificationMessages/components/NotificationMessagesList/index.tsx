import { useMemo } from 'react';
import clsx from 'clsx';
import { Box, Button, EmptyState, SkeletTable } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../../../store';
import type { FilterData } from '../../../../types';
import { prepareFilterForRequest } from '../../../../utils/prepareFilterForRequest';
import { EmptySettingsProps, ItemProps } from '../../index';
import { MessageItem } from './MessageItem';

import styles from './index.module.css';

const { LOAD_MORE_MESSAGES } = notificationCenterActions;

export type NotificationMessagesListProps = {
  currentFilter: FilterData;
  imgName?: string;
  imgSize?: number;
  classNames?: {
    containerClassName?: string;
    emptyContainer?: string;
    subTextClassName?: string;
    textClassName?: string;
    emptyStateContainer?: string;
    imageClassName?: string;
  };
  itemProps?: ItemProps;
  emptySettings?: EmptySettingsProps;
};

export const NotificationMessagesList = ({
  imgName,
  imgSize,
  classNames = {},
  currentFilter,
  itemProps,
  emptySettings
}: NotificationMessagesListProps) => {
  const {
    messagesListPaginationData,
    messages,
    isFetchingMessagesList,
    isFetchingMoreMessages
  } = useNotificationCenterStore([
    'messagesListPaginationData',
    'messages',
    'isFetchingMessagesList',
    'isFetchingMoreMessages'
  ]);
  const {
    containerClassName = '',
    emptyContainer = '',
    subTextClassName = '',
    textClassName = '',
    emptyStateContainer = '',
    imageClassName = ''
  } = classNames || {};

  const { offset, initialLimit, totalCount } = messagesListPaginationData;
  const { ids: messagesIds = [], data: messagesData = {} } = messages;
  const { t } = useI18n();

  const emptyStateText = useMemo(() => {
    const { dateOptionId, status, category } = currentFilter;

    if (dateOptionId === '90' && status === 'all' && category === 'all') {
      return {
        text: t('web.personaloffice.messages.nomessages.1'),
        subText: t('web.personaloffice.messages.nomessages.2')
      };
    }

    return {
      text: t('web.personaloffice.messages.noresultsforfilters.1'),
      subText: t('web.personaloffice.messages.noresultsforfilters.2')
    };
  }, [currentFilter, t]);

  const loadMore = async () => {
    await LOAD_MORE_MESSAGES({
      filter: prepareFilterForRequest(currentFilter),
      pagination: {
        limit: initialLimit,
        offset
      }
    });
  };

  if (!isFetchingMessagesList && !messagesIds?.length) {
    return (
      <EmptyState
        imgName={imgName}
        imgSize={imgSize}
        text={emptyStateText.text}
        subText={emptyStateText.subText}
        className={clsx(styles.emptyStateContainer, emptyStateContainer)}
        classNames={{
          textClassName: clsx(styles.emptyStateText, textClassName),
          subTextClassName: clsx(styles.emptyStateSubText, subTextClassName),
          containerClassName: emptyContainer,
          imageClassName
        }}
        {...emptySettings}
      />
    );
  }

  return (
    <>
      {isFetchingMessagesList ? (
        <SkeletTable
          classNames={{ classNameItem: styles.skeletItem }}
          skeletItems={5}
        />
      ) : (
        <Box
          direction="column"
          align="center"
          justify="center"
          className={clsx(styles.container, containerClassName)}
          data-role="messages-list"
        >
          {messagesIds.map((messageId) => (
            <div key={messageId} className={styles.messageItemContainer}>
              <MessageItem
                data={messagesData[messageId]}
                classNames={classNames}
                {...itemProps}
              />
            </div>
          ))}
          {offset < totalCount && (
            <Button
              onClick={loadMore}
              size="m"
              actionType="color3"
              intent="quaternary"
              processing={isFetchingMoreMessages}
            >
              {t('web.personaloffice.messages.showmore.btn')}
            </Button>
          )}
        </Box>
      )}
    </>
  );
};
