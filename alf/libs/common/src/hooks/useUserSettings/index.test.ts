import { renderHook } from '@testing-library/react';
import { useUserSettings } from './index';

const mockUseSiteSettings = jest.fn();

jest.mock('@namespace/cms', () => ({
  useSiteSettings: () => mockUseSiteSettings()
}));

describe('useUserSettings', () => {
  it('returns user settings from site settings', () => {
    mockUseSiteSettings.mockReturnValue({
      otherSettings: { userSettings: { lineViewType: 'table' } }
    });

    const { result } = renderHook(() => useUserSettings());

    expect(result.current).toEqual({ lineViewType: 'table' });
  });
});
