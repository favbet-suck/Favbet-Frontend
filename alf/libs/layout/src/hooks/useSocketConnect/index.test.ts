import { renderHook } from '@testing-library/react';
import { post } from '@namespace/helpers';
import { getSocketInstance } from '@namespace/socket';
import { SOCKET_URLS } from '@namespace/socket/src/constants';
import { useWidgetStore } from '@namespace/widget';
import { useSocketConnect } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn()
}));

jest.mock('@namespace/socket', () => ({
  socketConnect: jest.fn(),
  getSocketInstance: jest.fn(() => ({
    setUrl: jest.fn().mockReturnValue('/casino')
  })),
  MAX_SOCKET_RECONNECTION_ATTEMPTS_FIRST_TIME: 3
}));

jest.mock('@namespace/socket/src/instances/bullet', () => ({
  bulletConnect: jest.fn()
}));

jest.mock('@namespace/widget', () => {
  const actual = jest.requireActual('@namespace/widget');
  return {
    ...actual,
    IS_WIDGET: true
  };
});

describe('useSocketConnect', () => {
  window.location.host = 'HUY';

  beforeEach(() => {
    jest.clearAllMocks();
    (post as jest.Mock).mockResolvedValue(undefined);
  });

  describe('useSocketConnect', () => {
    it('calls setUrl with widget SSID', async () => {
      const setUrl = jest.fn();

      (getSocketInstance as jest.Mock).mockReturnValue({
        setUrl
      });

      useWidgetStore.setState({ ssid: '2412409802' });

      renderHook(() => useSocketConnect());

      await Promise.resolve();

      expect(setUrl).toHaveBeenCalledWith(
        `${SOCKET_URLS.SOCKET}?SSID=2412409802`
      );
    });
  });
});
