import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useMatchPaths } from '@namespace/router';
import { useIsCritAllowedOnCurrentPage } from './index';

// Mock current path for testing
let mockCurrentPath = '/home';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPaths: jest.fn()
}));

const mockUseOtherSettings = useOtherSettings as jest.Mock;
const mockUseMatchPaths = useMatchPaths as jest.Mock;

// Basic implementation of useMatchPaths that checks if current path matches any disabled routes
mockUseMatchPaths.mockImplementation((routes: string[]) => {
  if (!routes || routes.length === 0) {
    return false;
  }

  return routes.some((route) => {
    return mockCurrentPath.startsWith(route);
  });
});

describe('useIsCritAllowedOnCurrentPage', () => {
  beforeEach(() => {
    mockUseOtherSettings.mockReturnValue({
      routesWithDisabledCriticalNotifications: []
    });
    jest.clearAllMocks();
    mockCurrentPath = '/home'; // Reset to default
  });

  it('should return true when no routes are disabled', () => {
    mockUseOtherSettings.mockReturnValue({
      routesWithDisabledCriticalNotifications: []
    });

    const { result } = renderHook(() => useIsCritAllowedOnCurrentPage());

    expect(result.current).toBe(true);
  });

  it('should return true when current path does not match disabled routes', () => {
    mockUseOtherSettings.mockReturnValue({
      routesWithDisabledCriticalNotifications: ['/admin']
    });
    mockCurrentPath = '/home';

    const { result } = renderHook(() => useIsCritAllowedOnCurrentPage());

    expect(result.current).toBe(true);
  });

  it('should return false when current path matches disabled routes', () => {
    mockUseOtherSettings.mockReturnValue({
      routesWithDisabledCriticalNotifications: ['/admin']
    });
    mockCurrentPath = '/admin';

    const { result } = renderHook(() => useIsCritAllowedOnCurrentPage());

    expect(result.current).toBe(false);
  });
});
