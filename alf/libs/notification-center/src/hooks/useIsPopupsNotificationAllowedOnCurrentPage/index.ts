import { useOtherSettings } from '@namespace/cms';
import { useMatchPaths } from '@namespace/router';

export const useIsPopupsNotificationAllowedOnCurrentPage = () => {
  const { routesWithDisabledPopupsNotifications } = useOtherSettings();

  return !useMatchPaths(routesWithDisabledPopupsNotifications, {
    end: false
  });
};
