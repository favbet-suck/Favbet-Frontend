import { get } from 'lodash-es';
import { useOtherSettings } from '../../storeSettings';

export const useNotificationsSettings = () => {
  const otherSettings = useOtherSettings();

  return get(otherSettings, 'notifications', {});
};
