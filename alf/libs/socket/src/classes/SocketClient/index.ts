/* eslint-disable no-underscore-dangle */
import { isFunction } from 'lodash-es';
import { omit } from 'ramda';
import ReconnectingWebSocket from 'reconnecting-websocket';
import { v4 as uuid } from 'uuid';
import {
  ConnectionEventType,
  ConnectParams,
  SentMessage,
  SocketMessage,
  Subscriber
} from '../../types';
import { EventEmitter } from '../EventEmitter';

// import { collectSocketData } from '@namespace/helpers/src/utils/collectData';

const maybeArray = (a: SocketMessage | SocketMessage[]): SocketMessage[] =>
  Array.isArray(a) ? a : [a];

export class SocketClient {
  _ev: EventEmitter;

  url: string = '';

  isOkPing: boolean = false;

  withCid: boolean = true;

  pingDelay?: number = 50000;

  initMessages: SocketMessage[] = [];

  maxRetries: number = 10;

  // eslint-disable-next-line class-methods-use-this
  connectionHandler: (
    readyState: number,
    type: string,
    ...rest: unknown[]
  ) => void = () => {};

  connection: ReconnectingWebSocket | null = null;

  subscribers: Subscriber[] = [];

  sentMessages: Record<string, SentMessage> = {};

  beforeConnectionOpenMessages: SocketMessage[] = [];

  isOpen: boolean = false;

  isFirstOpen: boolean = true;

  constructor() {
    this._ev = new EventEmitter();
  }

  connect({
    url,
    connectionHandler = () => {},
    isOkPing = false,
    withCid = true,
    messages = [],
    socketParams = {},
    pingDelay = 50000,
    maxReconnectionAttempts = 10
  }: ConnectParams): this {
    this.url = url;
    this.isOkPing = isOkPing;
    this.withCid = withCid;
    this.pingDelay = pingDelay;
    this.initMessages = messages;
    this.maxRetries = maxReconnectionAttempts;
    this.connectionHandler = connectionHandler;

    this.connection = new ReconnectingWebSocket(() => this.url, undefined, {
      minReconnectionDelay: 3000,
      maxReconnectionDelay: 15000,
      connectionTimeout: 10000,
      maxRetries: maxReconnectionAttempts,
      ...socketParams
    });

    this.connection.onclose = this.onClose;
    this.connection.onerror = this.onError;
    this.connection.onopen = this.onOpen;
    this.connection.onmessage = this.onMessage;

    const pingMessage: SocketMessage = this.isOkPing
      ? { ping: 'ok' }
      : { cid: 'ping', cmd: 'ping' };
    setInterval(() => this.send(pingMessage), this.pingDelay);

    return this;
  }

  setSubscribers(subscribers: Subscriber[]): void {
    this.subscribers = subscribers;
  }

  setUrl(newUrl: string): void {
    this.url = newUrl;
  }

  setSentMessages(sentMessages: Record<string, SentMessage>): void {
    this.sentMessages = sentMessages;
  }

  setBeforeConnectionOpenMessages(messages: SocketMessage[]): void {
    this.beforeConnectionOpenMessages = messages;
  }

  defaultConnectionHandler(
    type: ConnectionEventType,
    ...rest: unknown[]
  ): void {
    this._ev.trigger(type, ...rest);

    if (this.connection) {
      console.log(
        `connection ${type}: ready state ${this.connection.readyState}, url ${this.connection.url}`
      );
      this.connectionHandler(this.connection.readyState, type, ...rest);
    }
  }

  onOpen = (): void => {
    this.isOpen = true;
    this.defaultConnectionHandler('open');
    // if (this.withCid) {
    //   this.send({ async: true });
    // }
    for (const msg of [
      ...this.beforeConnectionOpenMessages,
      ...this.initMessages,
      ...this.subscribers.filter((s) => s.message).map((s) => s.message!)
    ]) {
      if (msg) {
        this.send(msg);
      }
    }
    if (this.isFirstOpen) {
      this.isFirstOpen = false;
      if (!this.withCid) {
        this.setBeforeConnectionOpenMessages([]);
      }
    }
  };

  onClose = (
    event: Parameters<NonNullable<ReconnectingWebSocket['onclose']>>[0]
  ): void => {
    this.isOpen = false;
    this.defaultConnectionHandler('close', event);
  };

  onError = (
    error: Parameters<NonNullable<ReconnectingWebSocket['onerror']>>[0]
  ): void => {
    this.defaultConnectionHandler('error', error);
  };

  onMessage = (message: MessageEvent): void => {
    try {
      const { data } = message;
      const parsedData = JSON.parse(data);
      const { cid, ok, error } = parsedData;
      const sentMessage = this.sentMessages[cid]; // * sentMessages

      if (sentMessage) {
        if (ok) {
          sentMessage.resolve(parsedData);
        } else {
          sentMessage.reject(error);
        }
        this.setSentMessages(omit([cid], this.sentMessages));
      }

      // todo if it can be array - why `this.sentMessages` is not aware of it?
      for (const mes of maybeArray(parsedData)) {
        for (const { types, callback } of this.subscribers) {
          if (
            types.includes(mes.cid || '') ||
            types.includes(mes.type || '') ||
            types.includes(mes.event || '') ||
            (mes.data && types.includes(Object.keys(mes.data)[0])) ||
            types === 'all'
          ) {
            // TODO: uncomment when need to collect some data from sockets to use as mocks
            // collectSocketData(this.url, mes);
            callback(mes);
          }
        }
        if (this.withCid && this.beforeConnectionOpenMessages.length) {
          this.setBeforeConnectionOpenMessages(
            this.beforeConnectionOpenMessages.filter((m) => m.cid !== mes.cid)
          );
        }
      }
    } catch (e) {
      console.log(e);
    }
  };

  send(params: SocketMessage | (() => SocketMessage)): Promise<SocketMessage> {
    if (
      !this.connection ||
      this.connection.readyState !== ReconnectingWebSocket.OPEN
    ) {
      return new Promise((resolve) => {
        this._ev.once('open', resolve);
        // todo It's unclear right now if we should reject unsent messages at all. It seems, there's only one case when it needs to be rejected - when socket has finished all reconnection attempts and presumed finally dead. This, however, could interfere with site logic and prevent showing correct error page. Yet if we leave unsent messages waiting for connection we'll still have a chance to restore site in working condition later by calling this.connection.reconnect(). But at the cost of potential memory leaks due to hanging unsent messages.
        // this._ev.once('error', reject);
      }).then(() => this.send(params));
    }

    return new Promise<SocketMessage>((resolve, reject) => {
      try {
        let message: SocketMessage = isFunction(params) ? params() : params;
        const cid = message.cid || uuid();
        message = {
          cmd: this.withCid ? message.cmd : undefined,
          cid: this.withCid ? cid : undefined,
          ...message
        };

        if (this.connection && this.isOpen) {
          this.connection.send(JSON.stringify(message));
        } else if (this.isFirstOpen) {
          this.setBeforeConnectionOpenMessages([
            ...this.beforeConnectionOpenMessages,
            message
          ]);
        }

        if (this.withCid && !this.sentMessages[message.cid || '']) {
          this.setSentMessages({
            ...this.sentMessages,
            [message.cid || '']: {
              resolve,
              reject
            }
          });
        }
      } catch (e) {
        console.warn(e);
      }
    });
  }

  subscribe(newSubscriber: Partial<Subscriber> = {}): void {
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

    if (message && this.isOpen) {
      this.send(message);
    }
  }

  unsubscribe(name: string): void {
    this.setSubscribers(this.subscribers.filter((s) => s.name !== name));
  }
}
