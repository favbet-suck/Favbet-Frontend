import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useChangeDefaultFilter } from './index';

jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useOtherSettings: jest.fn()
}));

describe('useChangeDefaultFilter', () => {
  it('should return true if isChangeDefaultFilter is true in otherSettings', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isChangeDefaultFilter: true
    });
    const { result } = renderHook(() => useChangeDefaultFilter());
    expect(result.current).toBe(true);
  });

  it('should return false if isChangeDefaultFilter is false in otherSettings', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isChangeDefaultFilter: false
    });
    const { result } = renderHook(() => useChangeDefaultFilter());
    expect(result.current).toBe(false);
  });

  it('should return false if isChangeDefaultFilter is not defined in otherSettings', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({});
    const { result } = renderHook(() => useChangeDefaultFilter());
    expect(result.current).toBe(false);
  });
});
