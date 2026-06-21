import { renderHook } from '@testing-library/react';
import { useGetLimits } from '@namespace/responsible-gambling';
import { useUserStore } from '@namespace/user/src/store';
import { useGetIsUserSelfExcluded } from '.';

jest.mock('@namespace/responsible-gambling', () => ({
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

  useGetLimits.mockReturnValue({ fetchLimits: fetchLimitsMock });
});

afterAll(() => {
  jest.useRealTimers();
});

describe('useGetIsUserSelfExcluded', () => {
  beforeEach(() => {
    useUserStore.setState(userMock);
  });

  it('should return default values', () => {
    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isLoading).toBeTruthy();
    expect(result.isUserSelfExcluded).toBeFalsy();
  });

  it('should trigger fetch limits', () => {
    renderHook(() => useGetIsUserSelfExcluded());

    expect(fetchLimitsMock).toHaveBeenCalled();
  });

  it('should finish loading when `limits` are loaded', () => {
    useUserStore.setState(userWithLoadedLimitsMock);
    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isLoading).toBeFalsy();
  });

  it('should finish loading when getch limits failed', () => {
    useUserStore.setState(userWithLoadedLimitsMock);
    fetchLimitsMock.mockRejectedValue({});

    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isLoading).toBeFalsy();
  });

  it('should return user is not excluded if there are no `exclusionTracking`', () => {
    useUserStore.setState(userWithLoadedLimitsMock);
    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isUserSelfExcluded).toBeFalsy();
  });

  it('should return user is not excluded if there is an expired `exclusionTracking`', () => {
    useUserStore.setState(userWithExpiredSelfExclusionMock);
    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isUserSelfExcluded).toBeFalsy();
  });

  it('should return user is excluded if there is an active `exclusionTracking`', () => {
    useUserStore.setState(userWithActiveSelfExclusionMock);
    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isUserSelfExcluded).toBeTruthy();
  });

  it('should return user is excluded if there is an `exclusionTracking` with no till date', () => {
    useUserStore.setState(activeExclusionWithNoTillDateMock);
    const {
      result: { current: result }
    } = renderHook(() => useGetIsUserSelfExcluded());

    expect(result.isUserSelfExcluded).toBeTruthy();
  });
});
