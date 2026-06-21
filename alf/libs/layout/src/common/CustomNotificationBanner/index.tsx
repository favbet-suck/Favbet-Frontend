import { ReactElement, useCallback, useState } from 'react';
import { Notification } from '@alf/uikit';
import { COOKIES_KEYS, getCookie, setCookie } from '@namespace/helpers';
import { HTMLSnippet } from '@namespace/snippets';

import styles from './index.module.css';

type NotificationBanner = {
  snippetId?: string;
  expires?: number;
};

const NotificationBanner = ({
  snippetId,
  expires = 365
}: NotificationBanner): ReactElement | null => {
  const isBannerViewed = getCookie(
    `${COOKIES_KEYS.IS_BANNER_VIEWED}-${snippetId}`,
    false
  );
  const [isShowBanner, setIsShowBanner] = useState(!isBannerViewed);

  const setViewed = useCallback(() => {
    setCookie(`${COOKIES_KEYS.IS_BANNER_VIEWED}-${snippetId}`, 'true', {
      expires
    });
    setIsShowBanner(false);
  }, [snippetId, expires]);

  if (snippetId && isShowBanner) {
    return (
      <Notification
        onClose={setViewed}
        message={
          <HTMLSnippet snippetId={snippetId} className={styles.htmlSnippet} />
        }
      />
    );
  }

  return null;
};

export default NotificationBanner;
