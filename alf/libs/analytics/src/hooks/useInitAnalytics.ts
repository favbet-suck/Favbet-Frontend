import { useEffect } from 'react';

type useInitAnalyticsProps = {
  userId?: number;
  userInfoLoaded: boolean;
};

export const useInitAnalytics = ({
  userId,
  userInfoLoaded
}: useInitAnalyticsProps) => {
  useEffect(() => {
    window?.newrelic?.addRelease?.(window.TAG_VERSION);
  }, []);

  useEffect(() => {
    if (userInfoLoaded) {
      window.newrelic?.setUserId?.(userId!);
    }
  }, [userId, userInfoLoaded]);
};
