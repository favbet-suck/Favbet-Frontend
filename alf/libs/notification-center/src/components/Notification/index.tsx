import { MouseEvent, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { MESSAGE_ICON_BY_TYPE } from '../../constants';
import { notificationCenterActions, NotificationDetails } from '../../store';
import { useGetMoreInfoAction } from './useGetMoreInfoAction';

import styles from './index.module.css';

const { READ_NOTIFICATION, SET_IS_NOTIFICATIONS_LIST_OPENED } =
  notificationCenterActions;

export const Notification = ({
  notification,
  className,
  customClassNames,
  customIcons
}: {
  notification: NotificationDetails;
  className?: string;
  customIcons?: Record<string, string>;
  customClassNames?: Record<string, string>;
}) => {
  const { t, f } = useI18n();
  const { notificationId, date, notificationText, category } = notification;

  const {
    wrapperClass = '',
    iconClass = '',
    moreInfoClass = '',
    iconCloseClass = ''
  } = customClassNames || {};

  const moreInfoAction = useGetMoreInfoAction(notification);
  const hasMoreInfo = moreInfoAction != null;
  const DATE_FORMATS_TYPES = f.getFormats();
  const formattedDate = useMemo(() => {
    if (
      f
        .getDateTime({ date: date * 1000 })
        .toFormat(DATE_FORMATS_TYPES.dd_MM) ===
      f.getDateTime().toFormat(DATE_FORMATS_TYPES.dd_MM)
    ) {
      return t('web.notifications.today.datelabel');
    }

    return f
      .getDateTime({ date: date * 1000 })
      .toFormat(DATE_FORMATS_TYPES.dd_MM);
  }, [DATE_FORMATS_TYPES.dd_MM, date, f, t]);

  const onClose = useCallback(
    (e: MouseEvent) => {
      e.stopPropagation();
      READ_NOTIFICATION(notificationId);
    },
    [notificationId]
  );

  const onClick = useCallback(() => {
    READ_NOTIFICATION(notificationId);
    if (moreInfoAction) {
      moreInfoAction();
    }
    SET_IS_NOTIFICATIONS_LIST_OPENED(false);
  }, [moreInfoAction, notificationId]);

  return (
    <div
      data-role="notification"
      className={clsx(
        styles.root,
        className,
        hasMoreInfo && styles.pointer,
        wrapperClass
      )}
      onClick={hasMoreInfo ? onClick : undefined}
    >
      <Icon
        data-role={`notification-${category}`}
        name={
          customIcons ? customIcons[category] : MESSAGE_ICON_BY_TYPE[category]
        }
        size="m"
        color="txt_color_1"
        className={clsx(styles.icon, iconClass)}
      />
      <Box
        data-role="notification-content"
        direction="column"
        gap="xs"
        top="xs"
        className={styles.contentContainer}
      >
        <AText
          data-role="notification-data"
          breed="R"
          size="s"
          color="txt_color_7"
        >
          {formattedDate}
        </AText>
        <AText
          data-role="notification-text"
          breed="R"
          size="s"
          color="txt_color_1"
        >
          {notificationText}
        </AText>
      </Box>

      {hasMoreInfo && (
        <AText
          data-role="notification-more-info"
          breed="BU"
          size="s"
          color="btn_primary_bg_color_1"
          className={clsx(styles.moreInfo, moreInfoClass)}
        >
          {t('web.notifications.moreinfo.btn')}
        </AText>
      )}

      <Box className={clsx(styles.close, iconCloseClass)}>
        <Icon
          data-role="notification-close"
          size="xs"
          name="icons/general/action/close"
          color="txt_color_7"
          onClick={onClose}
        />
      </Box>
    </div>
  );
};
