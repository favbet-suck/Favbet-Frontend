import { useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useRouteParams } from '@namespace/router';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';

import styles from './index.module.css';

const { FETCH_MESSAGE_DETAILS } = notificationCenterActions;

export const NotificationMessageDetails = ({
  isShowImage = true,
  isDefaultLayout = false
}: {
  isShowImage?: boolean;
  isDefaultLayout?: boolean;
}) => {
  const { messageDetails, isFetchingMessageDetails } =
    useNotificationCenterStore(['messageDetails', 'isFetchingMessageDetails']);
  const { t, f } = useI18n();
  const { messagePreview } = useGeneralRoutes();
  const { messageId } = useRouteParams(`${messagePreview}/:messageId`);
  const DATE_FORMATS_TYPES = f.getFormats();
  const { date, title, paContent } = messageDetails;
  const logAmplitude = useLogAmplitude();

  useEffect(() => {
    if (messageId) {
      FETCH_MESSAGE_DETAILS(Number(messageId));
    }
  }, [FETCH_MESSAGE_DETAILS, messageId]);

  useEffect(() => {
    const contentMessageButtom = document.querySelector(
      '[data-params-message-btn]'
    );

    if (!contentMessageButtom) {
      return;
    }

    const handleClick = () => {
      const params = JSON.parse(
        contentMessageButtom.getAttribute('data-params-message-btn') || ''
      );

      if (params) {
        logAmplitude({
          actionName: params?.event_type,
          attributes: {
            ...params?.event_properties
          }
        });
        logAction(params?.event_type, params?.event_properties);
      }
    };

    contentMessageButtom.addEventListener('click', handleClick);

    // eslint-disable-next-line consistent-return
    return () => {
      contentMessageButtom.removeEventListener('click', handleClick);
    };
  }, [isFetchingMessageDetails]);

  return !isFetchingMessageDetails ? (
    <Box
      component={isDefaultLayout ? undefined : PersonalOfficeWrapper}
      justify={isDefaultLayout ? 'center' : 'left'}
      padding={isDefaultLayout ? '0 m m m' : undefined}
      align="start"
    >
      <Box direction="column" className={styles.container}>
        <Box direction="column" className={styles.textContainer}>
          <AText
            breed="B"
            size="xl"
            color="txt_color_3"
            className={styles.textContainer}
            data-role="message-details-title"
          >
            {title}
          </AText>
          <Box data-role="message-details-date">
            <AText size="s" color="po_txt_color_1" className={styles.infoLabel}>
              {`${t('messages.preview.date')}: `}
            </AText>
            <AText breed="B" size="s" color="po_txt_color_1">
              {f
                .getDateTime({
                  date: date * 1000
                })
                .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)}
            </AText>
          </Box>
        </Box>
        <AText
          size="m"
          color="txt_color_3"
          dangerouslySetInnerHTML={{ __html: paContent }}
          data-role="message-details-content"
        />
      </Box>
      {isShowImage && (
        <Box justify="end" className={styles.imageWrap}>
          <Image name="general/email" width="170px" height="170px" alt="" />
        </Box>
      )}
    </Box>
  ) : null;
};
