import { useMemo } from 'react';
import { DateTime } from 'luxon';

type DateHelper = {
  getDateTime: (input?: { date: string; fromUTC?: boolean }) => DateTime;
};

const DEFAULT_DURATION = { hours: 1 };

export const useRegistrationBonusTimer = (
  registrationDate?: string,
  f?: DateHelper,
  duration: {
    hours?: number;
    minutes?: number;
    days?: number;
    seconds?: number;
  } = DEFAULT_DURATION
): number => {
  return useMemo(() => {
    if (!registrationDate || !f) {
      return 0;
    }

    const registrationDateTime = f.getDateTime({
      date: registrationDate.replace('Z', ''),
      fromUTC: true
    });
    const endTime = registrationDateTime.plus(duration);
    const currentTime = f.getDateTime();

    if (currentTime >= endTime) {
      return 0;
    }

    return endTime.toMillis() - currentTime.toMillis();
  }, [
    registrationDate,
    f,
    duration.hours,
    duration.minutes,
    duration.days,
    duration.seconds
  ]);
};
