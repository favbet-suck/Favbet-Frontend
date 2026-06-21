import { useEffect, useRef } from 'react';
import { pathOr } from 'ramda';
import { useSettingsStore } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { trackFavTv } from '../../api/trackFavTv';
import { useEvent } from '../../store';
import type { Event } from '../../store/types';

// todo I'm not sure 'provider' prop really exists on Event. Need to investigate and either remove it or fix it to proper place.
type BadEvent = Event & { provider: string };

export const useTrackFavTv = ({
  eventId,
  isValidStream
}: {
  eventId: number;
  isValidStream: boolean;
}) => {
  const timer = useRef<Date>(undefined);
  const trackFn = useRef<() => void>(undefined);

  const { language } = useI18n();
  const defaultCountry = useSettingsStore(
    pathOr(['UA', 'siteConfig', 'defaultCountry'])
  );

  const { id: userId = 0, countryId = defaultCountry } = useUserStore([
    'id',
    'countryId'
  ]);

  const { provider, eventDt: timeStart } = (useEvent(eventId) ||
    {}) as BadEvent;

  useEffect(() => {
    // a hack to remove dependencies
    trackFn.current = () => {
      if (!isValidStream) {
        return;
      }

      if (
        !timer.current ||
        new Date().valueOf() - timer.current.valueOf() < 30 * 1000
      ) {
        return;
      }

      trackFavTv({
        eventId,
        provider,
        timeStart,
        language,
        domain: window.location.origin,
        userId,
        countryId
      });
    };
  });

  useEffect(() => {
    timer.current = new Date();

    const onBeforeUnload = () => {
      trackFn.current?.();
    };

    window.addEventListener('beforeunload', onBeforeUnload);

    return () => {
      trackFn.current?.();

      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, []);
};
