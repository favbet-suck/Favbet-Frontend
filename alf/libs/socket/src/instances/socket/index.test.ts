import { SOCKET_URLS } from '../../constants';
import { getSocketInstance, socketConnect, socketSend } from './index';

jest.mock('../../classes/SocketClient');

describe('@socket/instances/socket', () => {
  const envBck = process.env;
  beforeEach(() => {
    process.env = {
      ...process.env,
      REACT_APP_SOCKET_PING_DELAY: '2233',
      REACT_APP_MAX_SOCKET_RECONNECTION_ATTEMPTS: '13'
    };
  });

  afterEach(() => {
    process.env = envBck;
  });

  it('should always have instance', () => {
    expect(getSocketInstance()).toBeDefined();
  });

  it('should not have connection by default', () => {
    expect(getSocketInstance()).not.toHaveProperty('connection');
  });

  describe('socketSend', () => {
    it('getSocketInstance should be called each time socketSend called', () => {
      const { send } = getSocketInstance();
      expect(socketSend).not.toEqual(send);
    });

    it('socketSend send should pas all args to send', () => {
      socketSend({ cmd: 'socket' });
      const { send } = getSocketInstance();
      expect(send).toHaveBeenLastCalledWith({ cmd: 'socket' });
    });
  });

  it('should connect with particular params', () => {
    const params = {
      connectionHandler: () => {}
    };
    socketConnect(params);

    expect(getSocketInstance().connect).toHaveBeenLastCalledWith(
      expect.objectContaining({
        url: `${SOCKET_URLS.SOCKET}`,
        pingDelay: 2233,
        maxReconnectionAttempts: 13,
        connectionHandler: params.connectionHandler
      })
    );
  });
});
