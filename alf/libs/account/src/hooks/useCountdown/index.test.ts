import { renderHook } from '@testing-library/react';
import useCountdown from './index';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    f: {
      getDateTime: jest.fn(() => ({ ts: Date.now() }))
    }
  }))
}));

jest.mock('@namespace/helpers', () => ({
  useInterval: jest.fn(),
  usePrevious: jest.fn((value) => {
    const ref = { current: value };
    const prev = ref.current;
    ref.current = value;
    return prev;
  })
}));

describe('useCountdown', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct time', () => {
    const futureTimestamp = Date.now() + 5000;
    const { result } = renderHook(() => useCountdown(futureTimestamp));

    expect(result.current.time).toBeGreaterThan(0);
    expect(result.current.isCompleted).toBe(false);
  });

  it('should return 0 time when timestamp is in the past', () => {
    const pastTimestamp = Date.now() - 5000;
    const { result } = renderHook(() => useCountdown(pastTimestamp));

    expect(result.current.time).toBe(0);
  });

  it('should initialize with 0 when no timestamp provided', () => {
    const { result } = renderHook(() => useCountdown());

    expect(result.current.time).toBe(0);
    expect(result.current.isCompleted).toBe(false);
  });
});
