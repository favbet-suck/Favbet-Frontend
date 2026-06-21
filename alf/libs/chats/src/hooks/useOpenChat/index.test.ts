import { renderHook } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { FRESH_CHAT, SENDER_CHAT, WEBIM_CHAT } from '../../constants';
import { useSupport } from '../useSupport';
import { useOpenChat } from './index';

jest.mock('../useSupport', () => ({
  __esModule: true,
  useSupport: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { OPEN_CHAT: 'OPEN_CHAT' },
  logAction: jest.fn()
}));

const useSupportMock = useSupport as jest.Mock;

describe('useOpenChat', () => {
  const showSupport = jest.fn();
  const startWebim = jest.fn();

  beforeEach(() => {
    window.ShowSupport = showSupport;
    window.StartWebim = startWebim;
  });

  it('opens support chat for supported chat types', () => {
    useSupportMock.mockReturnValue({ chatName: SENDER_CHAT });

    const { result } = renderHook(() => useOpenChat());
    result.current.openChat();

    expect(logAction).toHaveBeenCalledWith(LOG_ACTIONS.OPEN_CHAT);
    expect(showSupport).toHaveBeenCalledTimes(1);
    expect(startWebim).not.toHaveBeenCalled();
  });

  it('opens support chat for explicit chat override', () => {
    useSupportMock.mockReturnValue({ chatName: SENDER_CHAT });

    const { result } = renderHook(() => useOpenChat(FRESH_CHAT));
    result.current.openChat();

    expect(showSupport).toHaveBeenCalledTimes(1);
    expect(startWebim).not.toHaveBeenCalled();
  });

  it('opens webim when chat type is WEBIM', () => {
    useSupportMock.mockReturnValue({ chatName: WEBIM_CHAT });

    const { result } = renderHook(() => useOpenChat());
    result.current.openChat();

    expect(showSupport).not.toHaveBeenCalled();
    expect(startWebim).toHaveBeenCalledTimes(1);
  });

  it('does nothing when chat type is not supported', () => {
    useSupportMock.mockReturnValue({ chatName: 'unknown' });

    const { result } = renderHook(() => useOpenChat());
    result.current.openChat();

    expect(showSupport).not.toHaveBeenCalled();
    expect(startWebim).not.toHaveBeenCalled();
  });
});
