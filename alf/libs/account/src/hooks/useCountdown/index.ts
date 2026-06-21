import { useCallback, useEffect, useMemo, useState } from 'react';
import { useInterval, usePrevious } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

type UseCountdownReturn = {
  time: number;
  isCompleted: boolean;
};

const useCountdown = (
  startTimeStamp: number = 0,
  step: number = 1000
): UseCountdownReturn => {
  const { f } = useI18n();
  const [time, setTime] = useState(0);
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  const initialTime = useMemo(() => {
    const now = (f.getDateTime() as unknown as { ts: number }).ts;

    return startTimeStamp - now > 0 ? startTimeStamp - now : 0;
  }, [startTimeStamp, f]);

  const prevTime = usePrevious<number>(time);
  const isCompleted = useMemo(
    () => Boolean(prevTime && !time),
    [prevTime, time]
  );

  const ticker = useCallback(() => {
    const now = Date.now();
    const elapsed = now - lastUpdate;

    setTime((prev) => (prev - elapsed > 0 ? prev - elapsed : 0));
    setLastUpdate(now);
  }, [lastUpdate]);

  useInterval(ticker, time > 0 ? step : null);

  useEffect(() => {
    setTime(initialTime);
    setLastUpdate(Date.now());
  }, [initialTime]);

  return { time, isCompleted };
};

export default useCountdown;
