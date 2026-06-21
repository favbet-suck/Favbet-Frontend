import { useEffect } from 'react';

type EventName = keyof DocumentEventMap;
type EventCallback<T extends EventName> = (e: DocumentEventMap[T]) => void;

const useListener = <T extends EventName>(
  on: T,
  callback: EventCallback<T>
) => {
  useEffect(() => {
    if (on) {
      document.addEventListener(on, callback);
    }

    return () => {
      document.removeEventListener(on, callback);
    };
  }, [on, callback]);
};

export default useListener;
