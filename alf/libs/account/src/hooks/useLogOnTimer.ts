import { useEffect, useState } from 'react';
import {
  COOKIES_KEYS,
  getCookie,
  removeCookie,
  setCookie,
  useAnimationFrame
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';

export const useLogOnTimer = () => {
  const { f } = useI18n();
  const userId = useUserStore('id');
  const [time, setTime] = useState('');
  const DATE_FORMATS_TYPES = f.getFormats();

  useAnimationFrame(() => {
    const sessionStartTime = f.getDateTime({
      date: Number(getCookie(COOKIES_KEYS.LOG_ON))
    });
    if (!sessionStartTime) {
      setTime('');
      return;
    }
    const timeDiff = f
      .getDateTime()
      .diff(sessionStartTime)
      .toFormat(DATE_FORMATS_TYPES.FULL_TIME);

    if (timeDiff) {
      setTime(timeDiff);
    }
  }, 1000);

  useEffect(() => {
    if (userId) {
      if (!getCookie(COOKIES_KEYS.LOG_ON)) {
        setCookie(COOKIES_KEYS.LOG_ON, String(f.getDateTime().toMillis()), {
          expires: 30
        });
      }
    } else {
      removeCookie(COOKIES_KEYS.LOG_ON);
    }
  }, [f, userId]);

  return time;
};
