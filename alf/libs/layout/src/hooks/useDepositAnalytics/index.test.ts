import { renderHook } from '@testing-library/react';
import { bulletSubscribe, bulletUnsubscribe } from '@namespace/socket';
import { useDepositAnalytics } from './index';

jest.mock('@namespace/socket', () => ({
  bulletSubscribe: jest.fn(),
  bulletUnsubscribe: jest.fn()
}));

const bulletSubscribeMocked = bulletSubscribe as unknown as jest.Mock;
const bulletUnsubscribeMocked = bulletUnsubscribe as unknown as jest.Mock;

type DepositAnalyticsCallback = {
  action: string;
  deposit_counter?: number | false;
  deposit_amount?: number;
  currency?: string;
};

type BulletSubscribeArgs = {
  name: string;
  types: string[];
  callback: (payload: DepositAnalyticsCallback) => void;
};

describe('useDepositAnalytics', () => {
  let fbqMock: jest.Mock;

  const setFbq = () => {
    fbqMock = jest.fn();
    window.fbq = fbqMock;
  };

  const clearFbq = () => {
    delete window.fbq;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    setFbq();
  });

  afterEach(() => {
    clearFbq();
  });

  it('subscribes when enabled=true', () => {
    renderHook(() => useDepositAnalytics(true));

    expect(bulletSubscribeMocked).toHaveBeenCalledTimes(1);

    const args = bulletSubscribeMocked.mock.calls[0][0] as BulletSubscribeArgs;

    expect(args).toEqual(
      expect.objectContaining({
        name: 'on-deposit-google-analytics',
        types: ['deposit']
      })
    );
    expect(typeof args.callback).toBe('function');
  });

  it('does not subscribe when enabled is false/undefined', () => {
    renderHook(() => useDepositAnalytics(false));
    renderHook(() => useDepositAnalytics(undefined));

    expect(bulletSubscribeMocked).not.toHaveBeenCalled();
  });

  it('unsubscribes on unmount (enabled=true)', () => {
    const { unmount } = renderHook(() => useDepositAnalytics(true));

    unmount();

    expect(bulletUnsubscribeMocked).toHaveBeenCalledTimes(1);
    expect(bulletUnsubscribeMocked).toHaveBeenCalledWith(
      'on-deposit-google-analytics'
    );
  });

  it('unsubscribes on unmount even when enabled=false (cleanup still runs)', () => {
    const { unmount } = renderHook(() => useDepositAnalytics(false));

    unmount();

    expect(bulletUnsubscribeMocked).toHaveBeenCalledTimes(1);
    expect(bulletUnsubscribeMocked).toHaveBeenCalledWith(
      'on-deposit-google-analytics'
    );
  });

  it('calls fbq on "update" when depositCounter <= 1 and fbq exists', () => {
    let savedArgs: BulletSubscribeArgs | null = null;

    bulletSubscribeMocked.mockImplementation((args: unknown) => {
      savedArgs = args as BulletSubscribeArgs;
    });

    renderHook(() => useDepositAnalytics(true));

    expect(savedArgs).not.toBeNull();

    savedArgs!.callback({
      action: 'update',
      deposit_counter: 1,
      deposit_amount: 34,
      currency: 'RON'
    });

    expect(fbqMock).toHaveBeenCalledTimes(1);
    expect(fbqMock).toHaveBeenCalledWith('track', 'Purchase', {
      value: 34,
      currency: 'RON'
    });
  });

  it('uses value=0 when depositAmount is missing', () => {
    let savedArgs: BulletSubscribeArgs | null = null;

    bulletSubscribeMocked.mockImplementation((args: unknown) => {
      savedArgs = args as BulletSubscribeArgs;
    });

    renderHook(() => useDepositAnalytics(true));

    savedArgs!.callback({
      action: 'update',
      deposit_counter: 1,
      currency: 'USD'
    });

    expect(fbqMock).toHaveBeenCalledWith('track', 'Purchase', {
      value: 0,
      currency: 'USD'
    });
  });

  it('does not call fbq when action is not "update"', () => {
    let savedArgs: BulletSubscribeArgs | null = null;

    bulletSubscribeMocked.mockImplementation((args: unknown) => {
      savedArgs = args as BulletSubscribeArgs;
    });

    renderHook(() => useDepositAnalytics(true));

    savedArgs!.callback({
      action: 'create',
      deposit_counter: 1,
      deposit_amount: 10,
      currency: 'EUR'
    });

    expect(fbqMock).not.toHaveBeenCalled();
  });

  it('does not call fbq when depositCounter > 1', () => {
    let savedArgs: BulletSubscribeArgs | null = null;

    bulletSubscribeMocked.mockImplementation((args: unknown) => {
      savedArgs = args as BulletSubscribeArgs;
    });

    renderHook(() => useDepositAnalytics(true));

    savedArgs!.callback({
      action: 'update',
      deposit_counter: 2,
      deposit_amount: 10,
      currency: 'EUR'
    });

    expect(fbqMock).not.toHaveBeenCalled();
  });

  it('does not call fbq when depositCounter is missing (defaults to false)', () => {
    let savedArgs: BulletSubscribeArgs | null = null;

    bulletSubscribeMocked.mockImplementation((args: unknown) => {
      savedArgs = args as BulletSubscribeArgs;
    });

    renderHook(() => useDepositAnalytics(true));

    savedArgs!.callback({
      action: 'update',
      deposit_amount: 10,
      currency: 'EUR'
    });

    expect(fbqMock).not.toHaveBeenCalled();
  });

  it('does not call fbq when fbq is not defined', () => {
    clearFbq();

    let savedArgs: BulletSubscribeArgs | null = null;

    bulletSubscribeMocked.mockImplementation((args: unknown) => {
      savedArgs = args as BulletSubscribeArgs;
    });

    renderHook(() => useDepositAnalytics(true));

    savedArgs!.callback({
      action: 'update',
      deposit_counter: 1,
      deposit_amount: 10,
      currency: 'EUR'
    });

    expect(fbqMock).not.toHaveBeenCalled();
  });
});
