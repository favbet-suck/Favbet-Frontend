import { useEffect, useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  mailBoxActions,
  MESSAGE_TYPES,
  PersonalOfficeWrapper,
  useMessage
} from '@namespace/account';
import { useI18n, useLocation } from '@namespace/i18n';

import styles from './index.module.css';

const { SET_MESSAGE } = mailBoxActions;

const MailMessageDetails = () => {
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { pathname = '' } = useLocation();
  const messageId = useMemo(() => {
    const rawId = pathname.match(/\d+/)?.[0];
    return rawId ? Number(rawId) : null;
  }, [pathname]);
  const { message, checkAsRead, getMessage } = useMessage(messageId);
  const { messageDate, subject, messageText, read, type } = message;
  const date = messageDate
    ? f
        .getDateTime({
          date: messageDate.split('.')[0],
          fromUTC: true,
          format: DATE_FORMATS_TYPES.API_WITH_TIME
        })
        .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)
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
            size="l"
            color="po_txt_color_1"
            className={styles.textContainer}
          >
            {subject}
          </AText>
          <Box>
            <AText size="m" color="po_txt_color_1" className={styles.infoLabel}>
              {`${t('messages.preview.date')}: `}
            </AText>
            <AText breed="B" size="m" color="po_txt_color_1">
              {date}
            </AText>
          </Box>
        </Box>
        <AText
          size="m"
          color="po_txt_color_1"
          dangerouslySetInnerHTML={{ __html: messageText }}
        />
        {type === MESSAGE_TYPES.INBOX && (
          <AText
            breed="B"
            color="po_txt_color_1"
            size="s"
            className={styles.team}
          >
            {t('messages.preview.team')}
          </AText>
        )}
      </Box>
    </Box>
  );
};

export default MailMessageDetails;
