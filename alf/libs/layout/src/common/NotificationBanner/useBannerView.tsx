import { useCallback, useState } from 'react';
import { COOKIES_KEYS, getCookie, setCookie } from '@namespace/helpers';

export const useBannerView = (id: string, expires: number) => {
  const raw = getCookie(`${COOKIES_KEYS.IS_BANNER_VIEWED}-${id}`, 'false');
  const isBannerViewed = raw === 'true';

  const [isShowBanner, setIsShowBanner] = useState<boolean>(
    () => !isBannerViewed
  );

  const setViewed = useCallback((): void => {
    setCookie(`${COOKIES_KEYS.IS_BANNER_VIEWED}-${id}`, 'true', { expires });
    setIsShowBanner(false);
  }, [id, expires]);

  return { isShowBanner, setViewed };
};
