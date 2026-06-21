import { useCallback, useEffect, useMemo } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { PersonalOfficeWrapper } from '../../common';
import { MESSAGE_TYPES } from '../../constants';
import { useMessage } from '../../hooks/useMessage';
import { mailBoxActions } from '../../store/mailBox';

import styles from './index.module.css';

const { SET_MESSAGE } = mailBoxActions;

const MailMessageDetails = () => {
  const { t, f } = useI18n();
  const { goBack } = useHistory();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { pathname = [] } = useLocation();
  const messageId = useMemo(() => pathname.match(/\d/g)?.join(''), [pathname]);
  const { message, deleteMessage, checkAsUnread, checkAsRead, getMessage } =
    useMessage(messageId);
  const { messageDate, fromUser, subject, messageText, read, type } = message;

  const onDelete = useCallback(async () => {
    await deleteMessage();
    goBack();
  }, [deleteMessage]);

  const onCheckUnread = async () => {
    await checkAsUnread();
    goBack();
  };

  const date = messageDate
    ? f
        .getDateTime({
          date: messageDate.split('.')[0],
          fromUTC: true,
          format: DATE_FORMATS_TYPES.API_WITH_TIME
        })
        .toFormat(DATE_FORMATS_TYPES.MESSAGES)
    : '';

  useEffect(() => {
    if (messageId) {
      getMessage();
    }
  }, [messageId]);

  useEffect(() => {
    return () => SET_MESSAGE({});
  }, []);

  useEffect(() => {
    if (messageDate && !read) {
      checkAsRead();
    }
  }, [messageDate, read]);

  return (
    <Box component={PersonalOfficeWrapper} align="start">
      <Box direction="column" className={styles.container}>
        <Box direction="column" className={styles.textContainer}>
          <AText
            breed="B"
            size="xl"
            color="txt_color_3"
            className={styles.textContainer}
          >
            {subject}
          </AText>
          <Box>
            <AText size="s" color="txt_color_7" className={styles.infoLabel}>
              {`${t('messages.preview.from')}: `}
            </AText>
            <AText breed="B" size="s" color="txt_color_7">
              {fromUser}
            </AText>
          </Box>
          <Box>
            <AText size="s" color="txt_color_7" className={styles.infoLabel}>
              {`${t('messages.preview.date')}: `}
            </AText>
            <AText breed="B" size="s" color="txt_color_7">
              {date}
            </AText>
          </Box>
        </Box>
        <AText
          size="m"
          color="txt_color_3"
          dangerouslySetInnerHTML={{ __html: messageText }}
        />
        {type === MESSAGE_TYPES.INBOX && (
          <AText breed="B" color="txt_color_3" size="s" className={styles.team}>
            {t('messages.preview.team')}
          </AText>
        )}
        <Box justify="end" padding="0 s 0 m" className={styles.footer}>
          {type === MESSAGE_TYPES.INBOX && (
            <Button
              data-role="mail-message-details-button-unread"
              onClick={onCheckUnread}
              size="s"
              intent="quaternary"
              className={styles.messagesFilterAction}
            >
              <Icon
                size="s"
                color="btn_quaternary_color_4"
                name="icons/general/action/move_to"
              />
            </Button>
          )}
          <Button
            data-role="mail-message-details-button-delete"
            onClick={onDelete}
            size="s"
            intent="quaternary"
            className={styles.messagesFilterAction}
          >
            <Icon
              size="s"
              color="btn_quaternary_color_4"
              name="icons/general/action/delete"
            />
          </Button>
        </Box>
      </Box>
      <Box justify="end" className={styles.imageWrap}>
        <Image name="general/email" width="170px" height="170px" alt="" />
      </Box>
    </Box>
  );
};

export default MailMessageDetails;
