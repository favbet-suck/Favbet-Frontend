import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import {
  MESSAGE_ICON_BY_TYPE,
  UNREAD_MESSAGE_TYPE
} from '../../../../../constants';
import {
  MessageDetails,
  notificationCenterActions,
  useNotificationCenterStore
} from '../../../../../store';

import styles from './index.module.css';

const { REMOVE_NOTIFICATION_BY_MESSAGE_ID } = notificationCenterActions;

export const MessageItem = ({
  data,
  iconSize,
  categoryIconSize,
  classNames,
  icon,
  iconColor,
  customIcons
}: {
  data: MessageDetails;
  iconSize?: string;
  categoryIconSize?: string;
  classNames?: Record<string, string>;
  icon?: string;
  iconColor?: string;
  customIcons?: Record<string, string>;
}) => {
  const { category, date, status, title, messageId } = data;
  const notifications = useNotificationCenterStore('notifications');
  const { isDesktop } = useDeviceStore();
  const { f } = useI18n();
  const DATE_FORMATS = f.getFormats();
  const { messagePreview } = useGeneralRoutes();
  const { push } = useHistory();

  const {
    itemContent = '',
    itemContainer = '',
    mobileDate = '',
    detailsButton = '',
    titleContainer = '',
    mainInfo: mainInfoCustom = '',
    desktopDate = '',
    ...customStatuses
  } = classNames || {};

  return (
    <Box
      data-role="message-wrapper"
      className={clsx([
        styles.container,
        styles[status],
        itemContainer,
        customStatuses[status]
      ])}
    >
      <Box align="center" className={clsx(styles.mobileDate, mobileDate)}>
        <AText
          data-role="message-date"
          breed={status === UNREAD_MESSAGE_TYPE ? 'B' : 'R'}
          size="m"
        >
          {f
            .getDateTime({ date: date * 1000 })
            .toFormat(DATE_FORMATS.MESSAGES_NEW)}
        </AText>
      </Box>
      <Box
        data-role="message-content"
        align="center"
        justify="between"
        className={clsx(styles.content, itemContent)}
      >
        <Box align="center" className={clsx(styles.mainInfo, mainInfoCustom)}>
          <Box align="center">
            <Icon
              data-role="message-icon"
              size={categoryIconSize || (isDesktop ? 'm' : 's')}
              name={
                customIcons
                  ? customIcons[category]
                  : MESSAGE_ICON_BY_TYPE[category]
              }
              className={styles.messageIcon}
              color="txt_color_1"
            />
          </Box>
          <Box align="center" className={clsx(styles.desktopDate, desktopDate)}>
            <AText
              data-role="message-date"
              breed={status === UNREAD_MESSAGE_TYPE ? 'B' : 'R'}
              color={
                status === UNREAD_MESSAGE_TYPE
                  ? 'po_txt_color_1'
                  : 'po_txt_color_3'
              }
              size="m"
            >
              {f
                .getDateTime({ date: date * 1000 })
                .toFormat(DATE_FORMATS.MESSAGES_NEW)}
            </AText>
          </Box>
          <div className={clsx(styles.titleContainer, titleContainer)}>
            <AText
              data-role="message-title"
              size="m"
              breed={status === UNREAD_MESSAGE_TYPE ? 'B' : 'R'}
              color={
                status === UNREAD_MESSAGE_TYPE
                  ? 'po_txt_color_1'
                  : 'po_txt_color_3'
              }
            >
              {title}
            </AText>
          </div>
        </Box>
        <Box
          onClick={() => {
            push(`${messagePreview}/${messageId}`);
            if (notifications.find(({ messageId: mId }) => mId === messageId)) {
              REMOVE_NOTIFICATION_BY_MESSAGE_ID(messageId);
            }
          }}
        >
          <Box
            align="center"
            justify="center"
            className={clsx(styles.detailsButton, detailsButton)}
            data-role="message-details-btn"
          >
            <Icon
              size={iconSize || 'xs'}
              name={icon || 'icons/general/nav/go-to'}
              color={iconColor || 'accent_color_7'}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
