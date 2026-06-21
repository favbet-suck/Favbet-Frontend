import { ConnectionEventType } from '../../types';

type EventCallback = (...args: unknown[]) => void;

interface EventsMap {
  [eventName: string]: EventCallback[];
}

export class EventEmitter {
  events: EventsMap = {};

  trigger(eventName: ConnectionEventType, ...args: unknown[]): void {
    if (eventName in this.events) {
      for (const callback of this.events[eventName]) {
        callback(...args);
      }
    }
  }

  on(eventName: ConnectionEventType, callback: EventCallback): void {
    if (!(eventName in this.events)) {
      this.events[eventName] = [];
    }

    this.events[eventName].push(callback);
  }

  once(eventName: ConnectionEventType, callback: EventCallback): void {
    const onceWrapped: EventCallback = (...args: unknown[]) => {
      this.off(eventName, onceWrapped);

      callback(...args);
    };

    this.on(eventName, onceWrapped);
  }

  off(eventName: ConnectionEventType, callback?: EventCallback): void {
    if (arguments.length > 1 && callback) {
      this.removeListener(eventName, callback);
    } else {
      this.removeAllListeners(eventName);
    }
  }

  removeListener(
    eventName: ConnectionEventType,
    callback: EventCallback
  ): void {
    if (!(eventName in this.events)) {
      return;
    }

    this.events[eventName] = this.events[eventName].filter(
      (currentEvent) => currentEvent !== callback
    );

    if (this.events[eventName].length === 0) {
      delete this.events[eventName];
    }
  }

  removeAllListeners(eventName: ConnectionEventType): void {
    if (eventName in this.events) {
      delete this.events[eventName];
    }
  }
}
