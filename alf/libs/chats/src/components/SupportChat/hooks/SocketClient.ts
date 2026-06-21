import { isFunction } from 'lodash-es';
import { omit } from 'ramda';
import ReconnectingWebSocket, { type Message } from 'reconnecting-websocket';

export type SocketMessage = {
  event?: string;
  reqId?: number | string;
  userId?: number | string;
  name?: string;
  email?: string;
  nonce?: string;
  signature?: string;
  createdAt?: string | number | Date;
  token?: string;
  online?: boolean;
  agentId?: string | number;
  agentName?: string;
  typing?: boolean;
  text?: string;
  messages?: Array<{
    author?: string;
    agentName?: string;
    text?: string;
    filename?: string;
    filesize?: number;
    createdAt?: string | number | Date;
  }>;
  filename?: string;
  filetype?: string;
  size?: number;
  success?: boolean;
  page?: number;
  timestamp?: number;
};

type PendingMessage = {
  resolve: (value: SocketMessage) => void;
  reject: (reason?: SocketMessage) => void;
};

type Subscriber = {
  name: string;
  types: Array<string | number> | 'all';
  callback: (message: SocketMessage) => void;
  message?: SocketMessage;
};

type SocketClientOptions = {
  url: string;
  connectionHandler?: (readyState: number, type: string, event?: Event) => void;
  messages?: SocketMessage[];
  socketParams?: Record<string, unknown>;
  maxReconnectionAttempts?: number;
};

const maybeArray = <T>(value: T | T[]): T[] =>
  Array.isArray(value) ? value : [value];

export class SocketClient {
  constructor({
    url,
    connectionHandler = () => {},
    messages = [],
    socketParams = {},
    maxReconnectionAttempts = 10
  }: SocketClientOptions) {
    this.connection = new ReconnectingWebSocket(url, undefined, {
      maxRetries: maxReconnectionAttempts,
      ...socketParams
    });

    this.initMessages = messages;
    this.connectionHandler = connectionHandler;

    if (this.connection) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      this.connection.onclose = this.onClose;
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      this.connection.onerror = this.onError;
      this.connection.onopen = this.onOpen;
      this.connection.onmessage = this.onMessage;
    }

    this.messageSeq = 0;
  }

  connection: ReconnectingWebSocket;

  initMessages: SocketMessage[];

  connectionHandler: (readyState: number, type: string, event?: Event) => void;

  messageSeq: number;

  subscribers: Subscriber[] = [];

  sentMessages: Record<string, PendingMessage> = {};

  beforeConnectionOpenMessages: SocketMessage[] = [];

  isOpen = false;

  isFirstOpen = true;

  setSubscribers = (subscribers: Subscriber[]) => {
    this.subscribers = subscribers;
  };

  setSentMessages(sentMessages: Record<string, PendingMessage>) {
    this.sentMessages = sentMessages;
  }

  setBeforeConnectionOpenMessages(messages: SocketMessage[]) {
    this.beforeConnectionOpenMessages = messages;
  }

  defaultConnectionHandler = (type: string, event?: Event) => {
    if (process.env.NODE_ENV !== 'test') {
      this.connectionHandler(this.connection.readyState, type, event);
    }
  };

  onOpen = () => {
    this.isOpen = true;
    this.defaultConnectionHandler('open');
    [
      ...this.beforeConnectionOpenMessages,
      ...this.initMessages,
      ...this.subscribers.filter((s) => s.message).map((s) => s.message)
    ].forEach((message) => {
      if (message) {
        this.send(message);
      }
    });
    if (this.isFirstOpen) {
      this.isFirstOpen = false;
    }
  };

  onClose = (event: CloseEvent) => {
    this.isOpen = false;
    this.defaultConnectionHandler('close', event);
  };

  onError = (error: Event) => {
    this.defaultConnectionHandler('error', error);
  };

  onMessage = (message: MessageEvent<string>) => {
    try {
      const { data } = message;
      const parsedData = JSON.parse(data);
      const { reqId, status = true } = parsedData;
      const sentMessage = this.sentMessages[reqId];

      if (sentMessage) {
        if (status) {
          sentMessage.resolve(parsedData);
        } else {
          sentMessage.reject(parsedData);
        }
        this.setSentMessages(omit([reqId], this.sentMessages));
      }

      for (const mes of maybeArray(parsedData)) {
        for (const { types, callback } of this.subscribers) {
          if (
            types.includes(mes.reqId) ||
            types.includes(mes.event) ||
            types === 'all'
          ) {
            callback(mes);
          }
        }
        if (this.beforeConnectionOpenMessages.length) {
          this.setBeforeConnectionOpenMessages(
            this.beforeConnectionOpenMessages.filter(
              (m) => m.reqId !== mes.reqId
            )
          );
        }
      }
    } catch (e) {
      console.log(e);
    }
  };

  close = () => {
    this.connection.close();
  };

  send = (params: SocketMessage) =>
    new Promise((resolve, reject) => {
      try {
        let message = isFunction(params) ? params() : params;
        message = {
          event: message.event,
          seq: this.messageSeq,
          timestamp: new Date().getTime(),
          ...message
        };
        ++this.messageSeq;

        if (this.connection && this.isOpen) {
          this.connection.send(JSON.stringify(message));
        } else if (this.isFirstOpen) {
          this.setBeforeConnectionOpenMessages([
            ...this.beforeConnectionOpenMessages,
            message
          ]);
        }

        const reqIdKey = message?.reqId;
        if (reqIdKey && !this.sentMessages[reqIdKey]) {
          this.setSentMessages({
            ...this.sentMessages,
            [reqIdKey]: {
              resolve,
              reject
            }
          });
        }
      } catch (e) {
        console.warn(e);
      }
    });

  rawSend = (data: Message) => {
    this.connection.send(data);
  };

  subscribe = (newSubscriber: Partial<Subscriber> = {}) => {
    const { name, types, callback, message } = newSubscriber;
    if (name && types && isFunction(callback)) {
      const subscribersWithoutCurrent = this.subscribers.filter(
        (s) => s.name !== name
      );
      this.setSubscribers([
        ...subscribersWithoutCurrent,
        {
          name,
          types,
          callback,
          message
        }
      ]);
    }

    if (message) {
      this.send(message);
    }
  };

  unsubscribe = (name?: string) => {
    this.setSubscribers(this.subscribers.filter((s) => s.name !== name));
  };
}
