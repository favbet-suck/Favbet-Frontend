import { useEffect } from 'react';
import { useDeviceStore } from '@namespace/device';
import { notificationCenterActions } from '../../store';

const { FETCH_NOTIFICATIONS_INITIAL_DATA } = notificationCenterActions;

export const useNotificationsInitialData = () => {
  const { pageType } = useDeviceStore();

  useEffect(() => {
    FETCH_NOTIFICATIONS_INITIAL_DATA();
  }, [pageType]);

  return null;
};
