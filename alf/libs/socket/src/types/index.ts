export type SocketMessageData = {
  [key: string]:
    | string
    | number
    | boolean
    | string[]
    | number[]
    | SocketMessageData
    | SocketMessageData[]
    | undefined;
};

export type SocketMessage = {
  cid?: string;
  cmd?: string;
  type?: string;
  event?: string;
  data?: SocketMessageData;
  ok?: boolean;
  error?: string;
  ping?: string;
  async?: boolean;
  [key: string]: string | number | boolean | SocketMessageData | undefined;
};

export type Subscriber = {
  name: string;
  types: string[] | 'all';
  callback: (message: SocketMessage) => void;
  message?: SocketMessage | (() => SocketMessage);
};

export type SentMessage = {
  resolve: (value: SocketMessage) => void;
  reject: (error: string) => void;
};

export type ReconnectingWebSocketOptions = {
  minReconnectionDelay?: number;
  maxReconnectionDelay?: number;
  connectionTimeout?: number;
  maxRetries?: number;
  startClosed?: boolean;
  debug?: boolean;
  [key: string]: string | number | boolean | undefined;
};

export type ConnectParams = {
  url: string;
  connectionHandler?: (
    readyState: number,
    type: string,
    ...rest: unknown[]
  ) => void;
  isOkPing?: boolean;
  withCid?: boolean;
  messages?: SocketMessage[];
  socketParams?: ReconnectingWebSocketOptions;
  pingDelay?: number;
  maxReconnectionAttempts?: number;
};

export type SocketConnectParams = {
  ssid?: string | null;
  connectionHandler?: (
    readyState: number,
    type: string,
    ...rest: unknown[]
  ) => void;
};

export type ConnectionEventType = 'open' | 'close' | 'error';
