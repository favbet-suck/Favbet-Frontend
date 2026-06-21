import { ENDPOINTS } from '@namespace/endpoints';

const { SOCKET } = ENDPOINTS;

const protocol = window.location.protocol.includes('https') ? 'wss:' : 'ws:';

export const SOCKET_URLS = {
  SOCKET: `${protocol}//${window.location.host}${SOCKET.SOCKET}`,
  BULLET: `${protocol}//${window.location.host}${SOCKET.BULLET}`
};

export const MAX_SOCKET_RECONNECTION_ATTEMPTS_FIRST_TIME = 3;
