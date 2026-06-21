import { useCallback, useState } from 'react';
import clsx from 'clsx';
import { Box, Button, SkeletTable } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import EmptyData from '../EmptyData';
import MessageItem from '../MessageItem';

import styles from './index.module.css';

const MessagesList = ({
  place,
  messages,
  isFetching,
  totalPages,
  setPage,
  isCanUnRead,
  isCanCheck,
  customClassName = {},
  type,
  textSize = 's',
  imgName,
  deleteIconColor
}) => {
  const { t } = useI18n();
  const [currentPage, setCurrentPage] = useState(1);
  const { NoMessagesFound } = useThemeComponents();
  const showMore = useCallback(() => {
    setPage(currentPage + 1);
    setCurrentPage(currentPage + 1);
  }, [currentPage]);

  const {
    emptyClassName = {},
    wrapperClassName = '',
    itemClassName = '',
    showMoreButtonClassName = ''
  } = customClassName;

  if (isFetching && currentPage <= 1) {
    return <SkeletTable />;
  }

  if (!messages.length) {
    return NoMessagesFound ? (
      <NoMessagesFound />
    ) : (
      <EmptyData emptyClassName={emptyClassName} imgName={imgName} />
    );
  }

  return (
    <Box direction="column" className={wrapperClassName}>
      {messages.map((messageItem, index) => (
        <MessageItem
          key={messageItem.id}
          message={messageItem}
          isCanUnRead={isCanUnRead}
          isCanCheck={isCanCheck}
          customClassName={wrapperClassName}
          itemClassName={itemClassName}
          type={type}
          index={place ? `${place}-${index}` : index}
          textSize={textSize}
          deleteIconColor={deleteIconColor}
        />
      ))}
      {totalPages > 1 && totalPages > currentPage && (
        <Button
          data-role={place && `${place}-show-more`}
          size="m"
          actionType="color3"
          intent="quaternary"
          onClick={showMore}
          className={clsx(styles.showMoreButton, showMoreButtonClassName)}
          processing={isFetching}
        >
          {t('profile.loginHistory.showMore')}
        </Button>
      )}
    </Box>
  );
};

export default MessagesList;
