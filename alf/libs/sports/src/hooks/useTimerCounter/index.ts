import { useEffect, useState } from 'react';
import { inc } from 'ramda';
import { EVENT_TIMER_ACTION, EVENT_TIMER_DIRECTIONS } from '../../constants';
import type { EventTimer } from '../../store/types';
import { secondsToTime } from '../../utils';

const INTERVAL = 1000;

export const useTimerCounter = (
  timer: number | null | undefined,
  timerVector: string,
  action: string
): string => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    setCounter(0);

    if (!Number.isFinite(timer)) {
      return () => {};
    }

    let intervalId: ReturnType<typeof setInterval>;

    if (action === EVENT_TIMER_ACTION.START) {
      if (timerVector === EVENT_TIMER_DIRECTIONS.ASC) {
        intervalId = setInterval(() => setCounter(inc), INTERVAL);
      } else if (timerVector === EVENT_TIMER_DIRECTIONS.DESC) {
        intervalId = setInterval(() => {
          setCounter((cnt) => {
            const newCount = cnt - 1;

            if (newCount + timer <= 0) {
              clearInterval(intervalId);
            }

            return newCount;
          });
        }, INTERVAL);
      }
    }

    return () => clearInterval(intervalId);
  }, [action, timer, timerVector]);

  return secondsToTime(Number.isFinite(timer) ? timer + counter : 0);
};

export const useEventTimerCounters = (eventTimer: EventTimer) => {
  const { timer, timer2, timerVector, action } = eventTimer ?? {};
  const eventTimerCounter = useTimerCounter(timer, timerVector, action);
  const eventTimerCounter2 = useTimerCounter(timer2, timerVector, action);

  return { eventTimerCounter, timer2, eventTimerCounter2 };
};
