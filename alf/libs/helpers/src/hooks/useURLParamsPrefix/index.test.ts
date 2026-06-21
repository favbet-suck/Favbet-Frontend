import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms/src/storeSettings/selectors/otherSettings';
import { useURLParamsPrefix } from './index';

jest.mock('@namespace/cms/src/storeSettings/selectors/otherSettings', () => ({
  useOtherSettings: jest.fn()
}));

describe('useURLParamsPrefix', () => {
  const mockUseOtherSettings = useOtherSettings as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns "#" when isHashParamsEnabled is true', () => {
    mockUseOtherSettings.mockReturnValue({
      isHashParamsEnabled: true
    });

    const { result } = renderHook(() => useURLParamsPrefix());

    expect(result.current).toBe('#');
  });

  it('returns "?" when isHashParamsEnabled is false', () => {
    mockUseOtherSettings.mockReturnValue({
      isHashParamsEnabled: false
    });

    const { result } = renderHook(() => useURLParamsPrefix());

    expect(result.current).toBe('?');
  });

  it('returns "?" when isHashParamsEnabled is undefined', () => {
    mockUseOtherSettings.mockReturnValue({});

    const { result } = renderHook(() => useURLParamsPrefix());

    expect(result.current).toBe('?');
  });
});
