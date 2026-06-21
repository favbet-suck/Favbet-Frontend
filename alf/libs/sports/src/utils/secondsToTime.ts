import { Duration } from 'luxon';

const ZERO_TIME = '0:00';

export const secondsToTime = (seconds?: number | null) => {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return ZERO_TIME;
  }

  const duration = Duration.fromObject({ seconds });

  if (!duration.isValid) {
    return ZERO_TIME;
  }

  return duration.toFormat('m:ss');
};
