import { SocketClient } from '../../classes/SocketClient';
import { SOCKET_URLS } from '../../constants';
import { SocketMessage, Subscriber } from '../../types';

let bulletInstance: SocketClient | null = null;

export const getBulletInstance = (): SocketClient => {
  if (!bulletInstance) {
    bulletInstance = new SocketClient();
  }

  return bulletInstance;
};

export const bulletSend = (
  params: SocketMessage | (() => SocketMessage)
): Promise<SocketMessage> => getBulletInstance().send(params);

export const bulletSubscribe = (newSubscriber: Partial<Subscriber>): void => {
  getBulletInstance().subscribe(newSubscriber);
};

export const bulletUnsubscribe = (name: string): void => {
  getBulletInstance().unsubscribe(name);
};

export const bulletConnect = (): SocketClient =>
  getBulletInstance().connect({
    url: SOCKET_URLS.BULLET,
    withCid: false,
    isOkPing: true,
    pingDelay: import.meta.env.REACT_APP_SOCKET_PING_DELAY
      ? Number(import.meta.env.REACT_APP_SOCKET_PING_DELAY)
      : undefined,
    maxReconnectionAttempts: import.meta.env
      .REACT_APP_MAX_SOCKET_RECONNECTION_ATTEMPTS
      ? Number(import.meta.env.REACT_APP_MAX_SOCKET_RECONNECTION_ATTEMPTS)
      : undefined
  });
