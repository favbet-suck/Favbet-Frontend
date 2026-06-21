import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useMatchPathsWithQuery } from '@namespace/router';
import { useSmarticoSuspendCallback } from '../useSmarticoSuspendCallback';
import { useSmarticoPopupSuspended } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../useSmarticoSuspendCallback', () => ({
  useSmarticoSuspendCallback: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPathsWithQuery: jest.fn()
}));

describe('useSmarticoPopupSuspended', () => {
  const mockSuspendSmartico = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useMatchPathsWithQuery as jest.Mock).mockReturnValue(false);

    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoPopupExcludedRoutes: []
    });

    (useSmarticoSuspendCallback as jest.Mock).mockReturnValue(
      mockSuspendSmartico
    );
  });

  it('should return false when useMatchPathsWithQuery returns false', () => {
    const { result } = renderHook(() => useSmarticoPopupSuspended());

    expect(result.current).toBe(false);
  });

  it('should return true when useMatchPathsWithQuery returns true', () => {
    (useMatchPathsWithQuery as jest.Mock).mockReturnValue(true);

    const { result } = renderHook(() => useSmarticoPopupSuspended());

    expect(result.current).toBe(true);
  });

  it('should not call suspendSmartico when smartico is not available', () => {
    (useMatchPathsWithQuery as jest.Mock).mockReturnValue(true);

    renderHook(() => useSmarticoPopupSuspended());

    expect(mockSuspendSmartico).not.toHaveBeenCalled();
  });
});
