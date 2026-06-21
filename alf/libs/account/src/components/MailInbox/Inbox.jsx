import { useEffect, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { PersonalOfficeWrapper } from '../../common';
import MessagesList from '../../common/MessagesList';
import { MessagesListHeader } from '../../common/MessagesListHeader';
import { MESSAGE_TYPES } from '../../constants';
import { useInboxMessages } from '../../hooks';
import { mailBoxActions } from '../../store/mailBox';

const { UNSELECT_ALL_INBOX_MESSAGES } = mailBoxActions;

const Inbox = ({ id, imgName, customClassName = {}, deleteIconColor }) => {
  const { config } = useConfig(id);
  const {
    filterConfig,
    isOnlyFilter = false,
    isCanCheck = true,
    textSize = 's',
    isCanUnRead = true
  } = config;
  const {
    isFetching,
    inboxMessagesList: messagesList,
    selectedInboxMessages: selectedMessages,
    isSelectedAllInboxMessages: isSelectedAll,
    filter,
    onFilterChange,
    toggleSelectAll,
    onDelete,
    onSetUnread,
    totalPages,
    setPage
  } = useInboxMessages();

  const filteredSelectedMessagesList = useMemo(
    () => messagesList.filter((item) => selectedMessages.includes(item.id)),
    [messagesList, selectedMessages]
  );

  useEffect(() => {
    return () => {
      UNSELECT_ALL_INBOX_MESSAGES();
    };
  }, []);

  const { activePage, currentPage } = filter;
  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      className={customClassName.personalOfficeWrapperClassName}
    >
      <MessagesListHeader
        place="inbox-mails"
        filter={filter}
        selectedMessages={filteredSelectedMessagesList}
        onFilterChange={onFilterChange}
        isCanUnRead={isCanUnRead}
        isSelectedAll={isSelectedAll}
        filterConfig={filterConfig}
        messagesLength={messagesList.length}
        onSelectAll={toggleSelectAll}
        onDelete={onDelete}
        onSetUnread={onSetUnread}
        isOnlyFilter={isOnlyFilter}
      />
      <MessagesList
        place="inbox-mails"
        isFetching={isFetching}
        messages={messagesList}
        isCanUnRead={isCanUnRead}
        isCanCheck={isCanCheck}
        totalPages={totalPages}
        activePage={activePage}
        currentPage={currentPage}
        setPage={setPage}
        type={MESSAGE_TYPES.INBOX}
        customClassName={customClassName}
        textSize={textSize}
        imgName={imgName}
        deleteIconColor={deleteIconColor}
      />
    </Box>
  );
};

export default Inbox;
