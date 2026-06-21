import { MAX_RECONNECT_ATTEMPTS } from '../constants';
import { SocketClient, SocketMessage } from './SocketClient';

type SocketInstanceParams = {
  socketUrl: string;
  token?: string | null;
  initMessages?: SocketMessage[];
};

export type SocketInstanceType = [
  SocketClient['send'],
  SocketClient['subscribe'],
  SocketClient['unsubscribe'],
  SocketClient['rawSend'],
  SocketClient
];

export const socketInstance = ({
  socketUrl,
  token = null,
  initMessages = []
}: SocketInstanceParams): SocketInstanceType => {
  const socket = new SocketClient({
    url: token ? `${socketUrl}?token=${token}` : socketUrl,
    maxReconnectionAttempts: MAX_RECONNECT_ATTEMPTS,
    messages: initMessages
  });

  return [
    socket.send.bind(socket),
    socket.subscribe.bind(socket),
    socket.unsubscribe.bind(socket),
    socket.rawSend.bind(socket),
    socket
  ];
};
