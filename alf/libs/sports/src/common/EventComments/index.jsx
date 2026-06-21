import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useEventFields } from '../../store';

import styles from './index.module.css';

const EventComments = ({ eventId, classNames = {}, options = {} }) => {
  const {
    eventCommentTemplateComment: eventComments = [],
    eventStatusDescName = ''
  } = useEventFields({
    eventId,
    fields: ['eventCommentTemplateComment', 'eventStatusDescName']
  });
  const { commentsContainerClass = '', commentItemClass = '' } = classNames;
  const comments = [...eventComments?.filter((comment) => comment.length > 0)];
  const isDisplayComments =
    comments.length > 0 || eventStatusDescName.trim().length > 0;

  if (!isDisplayComments) {
    return null;
  }

  return (
    <Box
      align="center"
      className={clsx(styles.container, commentsContainerClass)}
    >
      {isDisplayComments && (
        <>
          {comments.length > 0 &&
            comments.map((comment, index) => {
              const key = `${eventId}-comments_${index}`;
              return (
                <AText
                  breed="R"
                  overflow="ellipsis"
                  className={clsx(styles.comment, commentItemClass)}
                  color="line_infotxt_5"
                  key={key}
                  data-role={`event-${index + 1}-comment`}
                  {...options}
                >
                  {comment}
                </AText>
              );
            })}
          {eventStatusDescName.trim().length > 0 && (
            <AText
              breed="R"
              overflow="ellipsis"
              className={clsx(styles.comment, commentItemClass)}
              color="line_infotxt_5"
              data-role="event-status-comment"
              {...options}
            >
              {eventStatusDescName}
            </AText>
          )}
        </>
      )}
    </Box>
  );
};

export default EventComments;
