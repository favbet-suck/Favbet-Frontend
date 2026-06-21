import { ReactElement, useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import NotificationBanner from '../../common/NotificationBanner';

const CookieNotification = (): ReactElement | null => {
  const [settings]: [
    {
      cookieNotification?: {
        snippetId?: string;
        expires?: number;
      };
    }
  ] = useContext(SiteSettingsContext);

  const { cookieNotification = {} } = settings;
  const { snippetId, expires } = cookieNotification;

  if (snippetId && expires) {
    return <NotificationBanner snippetId={snippetId} expires={expires} />;
  }

  return null;
};

export default CookieNotification;
