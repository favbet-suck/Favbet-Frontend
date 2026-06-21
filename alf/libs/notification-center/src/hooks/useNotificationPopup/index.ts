/* eslint-disable no-underscore-dangle */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDeviceStore } from '@namespace/device';
import {
  NOTIFICATION_TYPES,
  notificationsActions
} from '@namespace/notifications';
import { setNotificationsPopupStatus } from '../../api/setNotificationsPopupStatus';
import {
  notificationCenterActions,
  NotificationPopupsDetails
} from '../../store';
import { useHideProfileMenuUnderNotifications } from '../useHideProfileMenuUnderNotifications';

const { removeNotification } = notificationsActions;
const { SKIP_POPUP_NOTIFICATION } = notificationCenterActions;

export const useNotificationPopup = ({
  popupId,
  image,
  mobileImage
}: NotificationPopupsDetails) => {
  const { isMobile } = useDeviceStore();

  const [isShowPopup, setIsShowPopup] = useState(true);

  useHideProfileMenuUnderNotifications(isShowPopup);

  const popupImage = useMemo(
    () => (isMobile ? mobileImage : image),
    [image, isMobile, mobileImage]
  );

  const handleOnClickButton = useCallback(() => {
    setNotificationsPopupStatus(popupId, 'call_to_action');
    setIsShowPopup(false);

    removeNotification(
      NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION
    );
    SKIP_POPUP_NOTIFICATION(popupId);
  }, [popupId]);

  const handleClose = useCallback(() => {
    setNotificationsPopupStatus(popupId, 'close');
    setIsShowPopup(false);

    removeNotification(
      NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION
    );
    SKIP_POPUP_NOTIFICATION(popupId);
  }, [popupId]);

  useEffect(() => {
    setNotificationsPopupStatus(popupId, 'seen');

    if (window._smartico?.suspendPopups && window._smartico.suspendInbox) {
      window._smartico.suspendPopups(true);
      window._smartico.suspendInbox(true);
    }

    return () => {
      if (window._smartico?.suspendPopups && window._smartico.suspendInbox) {
        window._smartico.suspendPopups(false);
        window._smartico.suspendInbox(false);
      }
    };
  }, [popupId]);

  return {
    isShowPopup,
    popupImage,
    handleOnClickButton,
    handleClose
  };
};
