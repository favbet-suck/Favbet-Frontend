import { act, renderHook } from '@testing-library/react';
import useCountdown from './index';

describe('helpers/src/hooks/useCountdown', () => {
  it('useCountdown check work', () => {
    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useCountdown(100000)
    });

    expect(result.result.current).toEqual({
      isCompleted: false,
      days: '00',
      hours: '00',
      minutes: '01',
      seconds: '40'
    });
  });
});

describe('useCountdown visibility handling', () => {
  beforeAll(() => {
    jest.useFakeTimers({ legacyFakeTimers: false });
    jest.setSystemTime(0);
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('resyncs currentTime on visibilitychange', () => {
    const DURATION = 5000;
    const { result } = renderHook(() => useCountdown(DURATION));

    expect(result.current.seconds).toBe('05');

    act(() => {
      jest.setSystemTime(2_000);
    });

    expect(result.current.seconds).toBe('05');

    act(() => {
      Object.defineProperty(document, 'hidden', {
        configurable: true,
        get: () => false
      });
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(result.current.seconds).toBe('03');
  });
});
