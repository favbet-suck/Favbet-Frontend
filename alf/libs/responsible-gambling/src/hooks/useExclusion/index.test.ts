import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { useGetLimits } from '../useGetLimits';
import { useExclusion } from './index';

jest.mock('../useGetLimits', () => ({
  useGetLimits: jest.fn()
}));

const fetchLimitsMock = jest.fn();

const expiredExclusion = {
  activeSince: Math.floor(new Date('2020').getTime() / 1000),
  activeTill: Math.floor(new Date('2021').getTime() / 1000)
};
const activeExclusionWithNoTillDate = {
  activeSince: Math.floor(new Date('2020').getTime() / 1000),
  activeTill: null
};
const activeExclusion = {
  activeSince: Math.floor(new Date('2020').getTime() / 1000),
  activeTill: Math.floor(new Date('2025').getTime() / 1000)
};

const userMock = {
  limits: {}
};
const userWithLoadedLimitsMock = {
  limits: {
    exclusionTracking: []
  }
};
const userWithExpiredSelfExclusionMock = {
  limits: {
    exclusionTracking: [expiredExclusion]
  }
};
const activeExclusionWithNoTillDateMock = {
  limits: {
    exclusionTracking: [activeExclusionWithNoTillDate]
  }
};
const userWithActiveSelfExclusionMock = {
  limits: {
    exclusionTracking: [activeExclusion]
  }
};

beforeEach(() => {
  jest.useFakeTimers().setSystemTime(new Date('2024-01-01'));

  (useGetLimits as jest.Mock).mockReturnValue({ fetchLimits: fetchLimitsMock });
});

afterAll(() => {
  jest.useRealTimers();
});

describe('useExclusion', () => {
  it('should return default values', () => {
    useUserStore.setState(userMock);

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isLoading).toBeTruthy();
    expect(result.isUserSelfExcluded).toBeFalsy();
  });

  it('should trigger fetch limits', () => {
    useUserStore.setState(userMock);

    renderHook(() => useExclusion());

    expect(fetchLimitsMock).toHaveBeenCalled();
  });

  it('should finish loading when `limits` are loaded', () => {
    useUserStore.setState(userWithLoadedLimitsMock);

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isLoading).toBeFalsy();
  });

  it('should finish loading when getch limits failed', () => {
    useUserStore.setState(userWithLoadedLimitsMock);
    fetchLimitsMock.mockRejectedValue({});

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isLoading).toBeFalsy();
  });

  it('should return user is not excluded if there are no `exclusionTracking`', () => {
    useUserStore.setState(userWithLoadedLimitsMock);

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isUserSelfExcluded).toBeFalsy();
  });

  it('should return user is not excluded if there is an expired `exclusionTracking`', () => {
    useUserStore.setState(userWithExpiredSelfExclusionMock);

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isUserSelfExcluded).toBeFalsy();
  });

  it('should return user is excluded if there is an active `exclusionTracking`', () => {
    useUserStore.setState(userWithActiveSelfExclusionMock);

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isUserSelfExcluded).toBeTruthy();
  });

  it('should return user is excluded if there is an `exclusionTracking` with no till date', () => {
    useUserStore.setState(activeExclusionWithNoTillDateMock);

    const {
      result: { current: result }
    } = renderHook(() => useExclusion());

    expect(result.isUserSelfExcluded).toBeTruthy();
  });
});
