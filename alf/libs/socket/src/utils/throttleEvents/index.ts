import { throttle } from 'lodash-es';

/*
  Util for merge few events in one array, 
  and process them together in reducer
*/

const throttleEvents = <T>(
  callback: (events: T[]) => void,
  delay: number = 2000
): ((event: T) => void) => {
  let events: T[] = [];

  const batch = throttle(
    (action: T[]) => {
      callback(action);
      events = [];
    },
    delay,
    { leading: false }
  );

  return (event: T): void => {
    events.push(event);
    batch(events);
  };
};

export default throttleEvents;
