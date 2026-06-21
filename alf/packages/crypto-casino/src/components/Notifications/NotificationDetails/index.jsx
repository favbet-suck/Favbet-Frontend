import { useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '@namespace/notification-center/src/store';
import { useRouteParams } from '@namespace/router';
import { BackHeader } from '../BackHeader';

import styles from './index.module.css';

const { FETCH_MESSAGE_DETAILS } = notificationCenterActions;

export const NotificationDetails = () => {
  const { messageDetails, isFetchingMessageDetails } =
    useNotificationCenterStore(['messageDetails', 'isFetchingMessageDetails']);
  const { f } = useI18n();
  const { isMobile } = useDeviceStore();
  const { messagePreview } = useGeneralRoutes();
  const { messageId } = useRouteParams(`${messagePreview}/:messageId`);
  const DATE_FORMATS_TYPES = f.getFormats();
  const { date, title, paContent } = messageDetails;

  useEffect(() => {
    if (messageId) {
      FETCH_MESSAGE_DETAILS(messageId);
    }
  }, [FETCH_MESSAGE_DETAILS, messageId]);

  return (
    !isFetchingMessageDetails && (
      <Box direction="column" gap={isMobile ? '0' : 'ms'}>
        <BackHeader title={title} />
        <Box component={PersonalOfficeWrapper} align="start" justify="center">
          <Box direction="column" gap="m" className={styles.container}>
            <AText size="m" dangerouslySetInnerHTML={{ __html: paContent }} />

            <AText component="p" breed="B" size="m" className={styles.date}>
              {f
                .getDateTime({
                  date: date * 1000
                })
                .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)}
            </AText>
          </Box>
        </Box>
      </Box>
    )
  );
};
