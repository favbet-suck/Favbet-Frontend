import { SocketClient as SocketClientType } from './index';

expect.extend({
  toBeAnything() {
    return {
      pass: true,
      message: () => 'Assertion failed'
    };
  }
});

jest.useFakeTimers();

const mockSend = jest.fn();
const mockReconnectingWebSocket = jest.fn(() => ({
  send: mockSend,
  readyState: 0,
  url: '',
  onopen: null as ((event: Event) => void) | null,
  onclose: null as ((event: CloseEvent) => void) | null,
  onerror: null as ((event: Event) => void) | null,
  onmessage: null as ((event: MessageEvent) => void) | null
})) as jest.Mock & { OPEN: number };
mockReconnectingWebSocket.OPEN = 1;

jest.mock('reconnecting-websocket', () => ({
  __esModule: true,
  default: mockReconnectingWebSocket
}));

describe('@socket/classes/SocketClient', () => {
  let SocketClient: typeof SocketClientType;
  let instance: SocketClientType;

  beforeEach(async () => {
    const module = await import('./index');
    SocketClient = module.SocketClient;
    jest.clearAllMocks();

    instance = new SocketClient();
  });

  describe('connect', () => {
    const params = {
      url: 'url',
      connectionHandler: () => {},
      isOkPing: true,
      withCid: false,
      messages: [],
      socketParams: { startClosed: true },
      pingDelay: 300,
      maxReconnectionAttempts: 5
    };

    it('should create connection', () => {
      instance.connect({ url: '' });

      expect(instance).toHaveProperty('connection');
    });

    it('should create connection with default params', () => {
      instance.connect({ url: '' });

      expect(instance.url).toBe('');
      expect(instance.connectionHandler).toBeInstanceOf(Function);
      expect(instance.isOkPing).toBe(false);
      expect(instance.withCid).toBe(true);
      expect(instance.initMessages).toEqual([]);
      expect(instance.pingDelay).toBe(50000);
      expect(mockReconnectingWebSocket).toHaveBeenLastCalledWith(
        expect.any(Function),
        undefined,
        expect.objectContaining({
          minReconnectionDelay: 3000,
          maxReconnectionDelay: 15000,
          connectionTimeout: 10000,
          maxRetries: 10
        })
      );
    });

    it('should create connection with provided params', () => {
      instance.connect(params);

      expect(instance.url).toBe(params.url);
      expect(instance.connectionHandler).toBe(params.connectionHandler);
      expect(instance.isOkPing).toBe(params.isOkPing);
      expect(instance.withCid).toBe(params.withCid);
      expect(instance.initMessages).toBe(params.messages);
      expect(instance.pingDelay).toBe(params.pingDelay);
      expect(mockReconnectingWebSocket).toHaveBeenLastCalledWith(
        expect.any(Function),
        undefined,
        expect.objectContaining({
          minReconnectionDelay: 3000,
          maxReconnectionDelay: 15000,
          connectionTimeout: 10000,
          maxRetries: params.maxReconnectionAttempts,
          startClosed: params.socketParams.startClosed
        })
      );
    });

    it('should subscribe connection to events on connect', () => {
      instance.connect({ url: '' });

      expect(instance.connection!.onclose).toBeInstanceOf(Function);
      expect(instance.connection!.onerror).toBeInstanceOf(Function);
      expect(instance.connection!.onopen).toBeInstanceOf(Function);
      expect(instance.connection!.onmessage).toBeInstanceOf(Function);
    });
  });

  describe('connection', () => {
    it('should send heartbeat ping by pingDelay interval', () => {
      jest.spyOn(instance, 'send');
      instance.connect({ url: '', pingDelay: 500 });
      jest.advanceTimersByTime(5000);

      expect(instance.send).toHaveBeenCalledTimes(10);
    });

    it('should trigger lifecycle methods on said events (open, close, message, error)', () => {
      const onOpen = jest.spyOn(instance, 'onOpen');
      const onClose = jest.spyOn(instance, 'onClose');
      const onMessage = jest.spyOn(instance, 'onMessage');
      const onError = jest.spyOn(instance, 'onError');
      instance.connect({ url: '' });

      const openEvent = new Event('open');
      instance.connection!.onopen!(openEvent);
      expect(onOpen).toHaveBeenCalledWith(openEvent);

      const closeEvent = new CloseEvent('close', { code: 1000, reason: '' });
      instance.connection!.onclose!(closeEvent);
      expect(onClose).toHaveBeenCalledWith(closeEvent);

      const messageEvent = { data: '{}' } as MessageEvent;
      instance.connection!.onmessage!(messageEvent);
      expect(onMessage).toHaveBeenCalledWith(messageEvent);

      const errorEvent = new ErrorEvent('error', { message: '' });
      instance.connection!.onerror!(errorEvent);
      expect(onError).toHaveBeenCalledWith(errorEvent);
    });

    it('should call connectionHandler on connection events with readyState and type args', () => {
      const connectionHandler = jest.fn();
      instance.connect({ url: '', connectionHandler });

      const openEvent = {} as Event;
      Object.defineProperty(instance.connection!, 'readyState', {
        value: 10,
        writable: true
      });
      instance.connection!.onopen!(openEvent);
      expect(connectionHandler.mock.calls[0]).toEqual([10, 'open']);

      const closeEvent = {} as CloseEvent;
      Object.defineProperty(instance.connection!, 'readyState', {
        value: 20,
        writable: true
      });
      instance.connection!.onclose!(closeEvent);
      expect(connectionHandler.mock.calls[1]).toEqual([
        20,
        'close',
        closeEvent
      ]);

      const errorEvent = {} as ErrorEvent;
      Object.defineProperty(instance.connection!, 'readyState', {
        value: 30,
        writable: true
      });
      instance.connection!.onerror!(errorEvent);
      expect(connectionHandler.mock.calls[2]).toEqual([
        30,
        'error',
        errorEvent
      ]);
    });
  });

  describe('send', () => {
    let send: jest.Mock;
    const getSendLastCallArg = () => {
      const [actual] = send.mock.calls.at(-1);
      return JSON.parse(actual as string);
    };
    const simOpenConnection = () => {
      Object.defineProperty(instance.connection!, 'readyState', {
        value: 1,
        writable: true
      });
      instance.connection!.onopen!({} as Event);
    };

    const simCloseConnection = () => {
      Object.defineProperty(instance.connection!, 'readyState', {
        value: 0,
        writable: true
      });
      instance.connection!.onclose!({} as CloseEvent);
    };

    beforeEach(() => {
      instance.connect({ url: 'url' });
      simOpenConnection();
      send = instance.connection!.send as jest.Mock;
    });

    it('should send with new cid and stringified params by default', () => {
      instance.send({ val: 'qwe' });

      const [actual] = send.mock.calls.at(-1);
      expect(actual).toEqual(expect.any(String));

      const actualJson = JSON.parse(actual);
      expect(actualJson).toEqual(
        expect.objectContaining({
          val: 'qwe',
          cid: expect.any(String)
        })
      );
    });

    it('should send with provided cid', () => {
      const msg = { val: 'qwe', cid: 'cid-1' };
      instance.send(msg);

      const actualJson = getSendLastCallArg();
      expect(actualJson).toEqual(msg);
    });

    it('should send without cid if "withCid" = false', () => {
      const msg = { val: 'qwe' };
      instance.withCid = false;
      instance.send(msg);

      const actualJson = getSendLastCallArg();
      expect(actualJson).toEqual(msg);
    });

    it('should send message produced by function', () => {
      const msg = { val: 'qwe', cid: 'cid-1' };
      const getMsg = () => msg;
      instance.send(getMsg);

      expect(getSendLastCallArg()).toEqual(msg);
    });

    it('should send on connection open if sent when was closed', async () => {
      simCloseConnection();
      const result = instance.send({ cid: 'qwe' });
      simOpenConnection();
      // skip frame to make sure onMessage is called AFTER send reconnection promise resolves
      await Promise.resolve().then(() => {
        instance.connection!.onmessage!({
          data: JSON.stringify({ cid: 'qwe', ok: true })
        } as MessageEvent);
      });

      await expect(result).resolves.not.toThrow();
    });

    // todo after refactoring should decide if we need rejection at all
    xit('should reject if socket returns error', async () => {
      simCloseConnection();
      const result = instance.send({});
      instance.connection!.onerror!({} as ErrorEvent);

      await expect(result).rejects.toBeAnything();
    });
  });

  describe('subscribe', () => {
    it('should subscribe to particular type', () => {
      const subscriber = { name: 'sss', types: ['st'], callback: () => {} };
      instance.subscribe(subscriber);

      expect(instance.subscribers).toContainEqual(
        expect.objectContaining(subscriber)
      );
    });

    it('should send message if subscriber has one', () => {
      const subscriber = { message: { m: 'my message' } };
      const sendSpy = jest.spyOn(instance, 'send');
      instance.subscribe(subscriber);

      expect(sendSpy).toHaveBeenCalledTimes(0);

      instance.isOpen = true;
      instance.subscribe(subscriber);

      expect(sendSpy).toHaveBeenLastCalledWith(subscriber.message);
    });
  });

  describe('unsubscribe', () => {
    it('should unsubscribe by name', () => {
      const subscriber = { name: 'sss', types: ['st'], callback: () => {} };
      instance.subscribe(subscriber);
      instance.unsubscribe(subscriber.name);

      expect(instance.subscribers).not.toContainEqual(
        expect.objectContaining(subscriber)
      );
    });
  });

  describe('onMessage', () => {
    it('should resolve previously sent message by cid if ok', () => {
      instance.connect({ url: '' });
      const request = { cid: 'cid-1' };
      const msg = {
        cid: request.cid,
        ok: true
      };
      const resolve = jest.fn();
      instance.sentMessages = {
        [request.cid]: { resolve, reject: jest.fn() }
      };

      instance.onMessage({ data: JSON.stringify(msg) } as MessageEvent);

      expect(resolve).toHaveBeenCalledWith(msg);
    });

    it('should reject previously sent message by cid if error', () => {
      instance.connect({ url: '' });
      const request = { cid: 'cid-1' };
      const msg = {
        cid: request.cid,
        error: 'fatal error'
      };
      const reject = jest.fn();
      instance.sentMessages = {
        [request.cid]: { resolve: jest.fn(), reject }
      };

      instance.onMessage({ data: JSON.stringify(msg) } as MessageEvent);

      expect(reject).toHaveBeenCalledWith(msg.error);
    });

    it('should trigger subscribers by cid/type/event/"all"', () => {
      const allSpy = jest.fn();
      const cidSpy = jest.fn();
      const typeSpy = jest.fn();
      const eventSpy = jest.fn();
      instance.subscribers = [
        { name: 'all', types: 'all', callback: allSpy },
        { name: 'cid', types: ['cid'], callback: cidSpy },
        { name: 'type', types: ['type'], callback: typeSpy },
        { name: 'event', types: ['event'], callback: eventSpy }
      ];

      const cidMsg = { cid: 'cid' };
      instance.onMessage({ data: JSON.stringify(cidMsg) } as MessageEvent);
      expect(allSpy).toHaveBeenLastCalledWith(cidMsg);
      expect(cidSpy).toHaveBeenLastCalledWith(cidMsg);

      const typeMsg = { type: 'type' };
      instance.onMessage({ data: JSON.stringify(typeMsg) } as MessageEvent);
      expect(allSpy).toHaveBeenLastCalledWith(typeMsg);
      expect(typeSpy).toHaveBeenLastCalledWith(typeMsg);

      const eventMsg = { event: 'event' };
      instance.onMessage({ data: JSON.stringify(eventMsg) } as MessageEvent);
      expect(allSpy).toHaveBeenLastCalledWith(eventMsg);
      expect(eventSpy).toHaveBeenLastCalledWith(eventMsg);

      expect(allSpy).toHaveBeenCalledTimes(3);
      expect(cidSpy).toHaveBeenCalledTimes(1);
      expect(typeSpy).toHaveBeenCalledTimes(1);
      expect(eventSpy).toHaveBeenCalledTimes(1);
    });

    xit('should parse array correctly', () => {
      // it's not clear what should happen exactly
    });
  });

  describe('negative cases', () => {
    it('should not throw error', () => {
      instance.connect({ url: '' });
      Object.defineProperty(instance.connection!, 'readyState', {
        value: 1,
        writable: true
      });
      instance.connection!.onopen!(new Event('open'));

      expect(() => {
        instance.send({});
        instance.send(() => {
          throw new Error();
        });

        type RecursiveType = { prop?: RecursiveType };
        const recursive: RecursiveType = {};
        recursive.prop = recursive;
        instance.send(recursive);

        instance.onMessage({ data: undefined } as unknown as MessageEvent);
        instance.onMessage({ data: '' } as MessageEvent);
        instance.onMessage({ data: 'null' } as MessageEvent);
        instance.sentMessages = {
          cid: { resolve: jest.fn(), reject: jest.fn() }
        };
        instance.onMessage({
          data: JSON.stringify({ cid: 'cid', ok: true })
        } as MessageEvent);
      }).not.toThrow();
    });
  });
});
