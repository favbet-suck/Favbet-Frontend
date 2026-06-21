import { IS_WIDGET } from '@namespace/widget/src/constants';
import { SocketClient } from '../../classes/SocketClient';
import { SOCKET_URLS } from '../../constants';
import { SocketConnectParams, SocketMessage, Subscriber } from '../../types';

declare global {
  interface Window {
    socketInstance?: SocketClient;
  }
}

let socketInstance: SocketClient | null = null;

export const getSocketInstance = (): SocketClient => {
  if (!socketInstance) {
    socketInstance = new SocketClient();
    if (process.env.NODE_ENV === 'development') {
      window.socketInstance = socketInstance;
    }
  }
  return socketInstance;
};

export const socketSend = (
  params: SocketMessage | (() => SocketMessage)
): Promise<SocketMessage> => getSocketInstance().send(params);

export const socketSubscribe = (newSubscriber: Partial<Subscriber>): void => {
  getSocketInstance().subscribe(newSubscriber);
};

export const socketUnsubscribe = (name: string): void => {
  getSocketInstance().unsubscribe(name);
};

export const socketConnect = ({
  ssid = null,
  connectionHandler
}: SocketConnectParams = {}): SocketClient =>
  getSocketInstance().connect({
    url: IS_WIDGET
      ? `${SOCKET_URLS.SOCKET}?SSID=${ssid || ''}`
      : SOCKET_URLS.SOCKET,
    pingDelay: import.meta.env.REACT_APP_SOCKET_PING_DELAY
      ? Number(import.meta.env.REACT_APP_SOCKET_PING_DELAY)
      : undefined,
    maxReconnectionAttempts: import.meta.env
      .REACT_APP_MAX_SOCKET_RECONNECTION_ATTEMPTS
      ? Number(import.meta.env.REACT_APP_MAX_SOCKET_RECONNECTION_ATTEMPTS)
      : undefined,
    connectionHandler
  });
