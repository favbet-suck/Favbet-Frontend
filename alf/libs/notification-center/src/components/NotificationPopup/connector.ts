import { getThemesComponent } from '@namespace/themes';
import { NotificationPopup as DefaultNotificationPopup } from './NotificationPopup';

export const NotificationPopup = getThemesComponent(
  DefaultNotificationPopup,
  'NotificationPopup'
);
