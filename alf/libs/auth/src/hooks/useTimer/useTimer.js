import { useEffect, useRef, useState } from 'react';

const ONE_SECOND = 1_000;

export const useTimer = ({ defaultValue, onExpired }) => {
  const [timer, setTimer] = useState(defaultValue);
  const [isTimerExpired, setIsTimerExpired] = useState(false);

  const isExpiredRef = useRef(false);

  useEffect(() => {
    if (isExpiredRef.current) {
      return undefined;
    }

    let interval = null;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(timer - ONE_SECOND);
      }, ONE_SECOND);
    }

    if (timer < ONE_SECOND) {
      isExpiredRef.current = true;
      setIsTimerExpired(true);
      onExpired();
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [onExpired, timer]);

  return { timer, isTimerExpired };
};
