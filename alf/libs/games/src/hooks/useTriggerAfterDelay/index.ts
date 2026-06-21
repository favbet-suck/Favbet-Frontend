import { useCallback, useEffect, useRef } from 'react';

type UseIdleTriggerParams = {
  allowTrigger: boolean;
  delaySeconds: number;
  onTrigger: () => void;
  once?: boolean;
  withIdle?: boolean;
};

export const useTriggerAfterDelay = ({
  allowTrigger,
  delaySeconds,
  onTrigger,
  once = true,
  withIdle = false
}: UseIdleTriggerParams) => {
  const idleTimeoutRef = useRef<number | null>(null);
  const hasFiredRef = useRef(false);

  const clearIdleTimer = useCallback(() => {
    if (idleTimeoutRef.current != null) {
      window.clearTimeout(idleTimeoutRef.current);
      idleTimeoutRef.current = null;
    }
  }, []);

  const startIdleTimer = useCallback(() => {
    clearIdleTimer();
    if (!allowTrigger) {
      return;
    }
    const delayMs = (delaySeconds || 0) * 1000;
    if (!delayMs) {
      return;
    }
    idleTimeoutRef.current = window.setTimeout(() => {
      if (!once || !hasFiredRef.current) {
        onTrigger();
        hasFiredRef.current = true;
      }
    }, delayMs);
  }, [allowTrigger, delaySeconds, onTrigger, once, clearIdleTimer]);

  const handleUserActivity = useCallback(() => {
    startIdleTimer();
  }, [startIdleTimer]);

  useEffect(() => {
    if (!allowTrigger) {
      return undefined;
    }

    startIdleTimer();

    const events: Array<keyof WindowEventMap> = [
      'mousemove',
      'keydown',
      'scroll',
      'touchstart',
      'click'
    ];

    if (withIdle) {
      events.forEach((evt) =>
        window.addEventListener(evt, handleUserActivity, { passive: true })
      );
    }

    return () => {
      clearIdleTimer();
      if (withIdle) {
        events.forEach((evt) =>
          window.removeEventListener(evt, handleUserActivity)
        );
      }
    };
  }, [
    allowTrigger,
    startIdleTimer,
    handleUserActivity,
    clearIdleTimer,
    withIdle
  ]);
};
