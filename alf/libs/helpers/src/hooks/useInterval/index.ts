import { useEffect, useRef } from 'react';

type Callblack = () => void;

const useInterval = (callback: Callblack, delay: number | null = 1000) => {
  const savedCallback = useRef<Callblack | undefined>(undefined);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    const tick = () => {
      savedCallback.current!();
    };

    if (delay !== null) {
      const id = setInterval(tick, delay);

      return () => clearInterval(id);
    }
    return undefined;
  }, [delay]);
};

export default useInterval;
