import { useEffect } from 'react';
import { Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { PersonalOfficeWrapper } from '../../common';
import MessagesList from '../../common/MessagesList';
import { MessagesListHeader } from '../../common/MessagesListHeader';
import { MESSAGE_TYPES } from '../../constants';
import { useOutboxMessages } from '../../hooks';
import { mailBoxActions } from '../../store/mailBox';

const { UNSELECT_ALL_OUTBOX_MESSAGES } = mailBoxActions;

const MailOutbox = ({ id, imgName, customClassName = '', deleteIconColor }) => {
  const { config } = useConfig(id);
  const {
    filterConfig,
    isOnlyFilter = false,
    isCanCheck = true,
    textSize = 's'
  } = config;
  const {
    isFetching,
    outboxMessagesList: messagesList,
    selectedOutboxMessages: selectedMessages,
    isSelectedAllOutboxMessages: isSelectedAll,
    filter,
    onFilterChange,
    toggleSelectAll,
    onDelete,
    totalPages,
    setPage
  } = useOutboxMessages();

  useEffect(() => {
    return () => {
      UNSELECT_ALL_OUTBOX_MESSAGES();
    };
  }, []);

  const { activePage } = filter;

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      <MessagesListHeader
        place="outbox-mails"
        filter={filter}
        selectedMessages={selectedMessages}
        onFilterChange={onFilterChange}
        isSelectedAll={isSelectedAll}
        filterConfig={filterConfig}
        messagesLength={messagesList.length}
        onSelectAll={toggleSelectAll}
        isCanUnread={false}
        onDelete={onDelete}
        isOnlyFilter={isOnlyFilter}
      />
      <MessagesList
        place="outbox-mails"
        isFetching={isFetching}
        messages={messagesList}
        isCanUnRead={false}
        isCanCheck={isCanCheck}
        setPage={setPage}
        activePage={activePage}
        totalPages={totalPages}
        type={MESSAGE_TYPES.OUTBOX}
        customClassName={customClassName}
        textSize={textSize}
        imgName={imgName}
        deleteIconColor={deleteIconColor}
      />
    </Box>
  );
};

export default MailOutbox;
