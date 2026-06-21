import { SOCKET_URLS } from '../../constants';
import { bulletConnect, bulletSend, getBulletInstance } from './index';

jest.mock('../../classes/SocketClient');

describe('@socket/instances/bullet', () => {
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
    expect(getBulletInstance()).toBeDefined();
  });

  it('should not have connection by default', () => {
    expect(getBulletInstance()).not.toHaveProperty('connection');
  });

  describe('bulletSend', () => {
    it('getSocketInstance should be called each time bulletSend called', () => {
      const { send } = getBulletInstance();
      expect(bulletSend).not.toEqual(send);
    });

    it('bulletSend send should pass all args to send', () => {
      bulletSend({ name: 'socket' });
      const { send } = getBulletInstance();
      expect(send).toHaveBeenLastCalledWith({ name: 'socket' });
    });
  });

  it('should connect with particular params', () => {
    bulletConnect();

    expect(getBulletInstance().connect).toHaveBeenLastCalledWith(
      expect.objectContaining({
        url: SOCKET_URLS.BULLET,
        withCid: false,
        isOkPing: true,
        pingDelay: 2233,
        maxReconnectionAttempts: 13
      })
    );
  });
});
