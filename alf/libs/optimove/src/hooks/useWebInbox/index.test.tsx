import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { useWebInbox } from '.';

const setUserIdMock = jest.fn();
const showInboxMock = jest.fn();

beforeEach(() => {
  window.optimoveSDK = {
    API: {
      reportEvent: jest.fn(),
      setUserId: setUserIdMock,
      Inbox: {
        showInbox: showInboxMock
      }
    }
  };
});

describe('useWebInbox', () => {
  beforeEach(() => {
    useUserStore.setState({ id: 123 });
  });

  it('should return function', () => {
    const {
      result: { current: result }
    } = renderHook(() => useWebInbox());

    expect(typeof result).toBe('function');
  });

  it('should ignore call if ther is no sdk', () => {
    window.optimoveSDK = undefined;

    const {
      result: { current: result }
    } = renderHook(() => useWebInbox());

    result();

    expect(setUserIdMock).not.toHaveBeenCalled();
    expect(showInboxMock).not.toHaveBeenCalled();
  });

  it('should ignore call if there is no user id', () => {
    useUserStore.setState({ id: undefined });

    const {
      result: { current: result }
    } = renderHook(() => useWebInbox());

    result();

    expect(setUserIdMock).not.toHaveBeenCalled();
    expect(showInboxMock).not.toHaveBeenCalled();
  });

  it('should show web inbox and intitalize user', () => {
    const {
      result: { current: result }
    } = renderHook(() => useWebInbox());

    result();

    expect(setUserIdMock).toHaveBeenCalled();
    expect(showInboxMock).toHaveBeenCalled();
  });

  it('should intitalize user once', () => {
    const {
      result: { current: result }
    } = renderHook(() => useWebInbox());

    result();

    expect(setUserIdMock).toHaveBeenCalledTimes(0);
    expect(showInboxMock).toHaveBeenCalledTimes(1);
  });
});
