import { getThemesHook } from '@namespace/themes';
import { useVerificationStatusNotification as useVerificationStatusNotificationDefault } from './index';

export const useVerificationStatusNotification = getThemesHook(
  useVerificationStatusNotificationDefault,
  'useVerificationStatusNotification'
);
