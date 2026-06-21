import { useEffect, useRef, useState } from 'react';
import useInterval from '../useInterval';

const useCountdown = (time: number) => {
  const [currentTime, setCurrentTime] = useState(time);
  const [isCompleted, setIsCompleted] = useState(false);
  const [currentDays, setCurrentDays] = useState('00');
  const [currentHours, setCurrentHours] = useState('00');
  const [currentMinutes, setCurrentMinutes] = useState('00');
  const [currentSeconds, setCurrentSeconds] = useState('00');

  const endTimeRef = useRef<number>(Date.now() + time);

  useInterval(
    () => {
      setCurrentTime((prevState) => prevState - 1000);
    },
    !isCompleted ? 1000 : undefined
  );

  useEffect(() => {
    if (time) {
      setCurrentTime(time);
    }
  }, [time]);

  useEffect(() => {
    if (currentTime > 0) {
      const days = Math.floor(currentTime / (1000 * 60 * 60 * 24));
      const hours = Math.floor((currentTime / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((currentTime / (1000 * 60)) % 60);
      const seconds = Math.floor((currentTime / 1000) % 60);

      setCurrentDays(days < 10 ? `0${days}` : days.toString());
      setCurrentHours(hours < 10 ? `0${hours}` : hours.toString());
      setCurrentMinutes(minutes < 10 ? `0${minutes}` : minutes.toString());
      setCurrentSeconds(seconds < 10 ? `0${seconds}` : seconds.toString());
    } else {
      setCurrentDays('00');
      setCurrentHours('00');
      setCurrentMinutes('00');
      setCurrentSeconds('00');
      setIsCompleted(true);
    }
  }, [currentTime]);

  useEffect(() => {
    const handler = () => {
      if (!document.hidden && !isCompleted) {
        const newRemaining = endTimeRef.current - Date.now();
        setCurrentTime(newRemaining > 0 ? newRemaining : 0);
      }
    };
    document.addEventListener('visibilitychange', handler);
    return () => {
      document.removeEventListener('visibilitychange', handler);
    };
  }, [isCompleted]);

  return {
    isCompleted,
    days: currentDays,
    hours: currentHours,
    minutes: currentMinutes,
    seconds: currentSeconds
  };
};

export default useCountdown;
