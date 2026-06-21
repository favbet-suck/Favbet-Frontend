import { useCallback, useEffect, useRef } from 'react';

type Callblack = (deltaTime: number) => void;

const useAnimationFrame = (callback: Callblack, delay = 0) => {
  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);
  const savedCallback = useRef<Callblack | undefined>(undefined);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const animate = useCallback<FrameRequestCallback>(
    (time) => {
      if (previousTimeRef.current) {
        const deltaTime = time - previousTimeRef.current;

        if (deltaTime >= delay) {
          savedCallback.current!(deltaTime);
          previousTimeRef.current = time;
        }
      } else {
        previousTimeRef.current = time;
      }
      requestRef.current = requestAnimationFrame(animate);
    },
    [callback, delay]
  );

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(requestRef.current!);
  }, [animate]);
};

export default useAnimationFrame;
