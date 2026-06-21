import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useAdvFilterSettings } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('useAdvFilterSettings', () => {
  it('should return correct settings', () => {
    useOtherSettings.mockReturnValue({
      sportsBookAdvFilter: {
        maxSportsCount: 5,
        maxCategoriesCount: 15,
        maxTournamentsCount: 25,
        otherSetting: 'value'
      }
    });

    const { result } = renderHook(() => useAdvFilterSettings());

    expect(result.current).toEqual({
      maxSportsCount: 5,
      maxCategoriesCount: 15,
      maxTournamentsCount: 25,
      otherSetting: 'value'
    });
  });

  it('should return default settings if sportsBookAdvFilter is undefined', () => {
    useOtherSettings.mockReturnValue({});

    const { result } = renderHook(() => useAdvFilterSettings());

    expect(result.current).toEqual({
      maxSportsCount: 2,
      maxCategoriesCount: 10,
      maxTournamentsCount: 20
    });
  });
});
