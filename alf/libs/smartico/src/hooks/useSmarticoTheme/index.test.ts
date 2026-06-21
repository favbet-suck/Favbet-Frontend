import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { COLOR_SCHEME_AUTO } from '@namespace/helpers';
import { getAutoColorScheme, useThemesStore } from '@namespace/themes';
import { useSmarticoTheme } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  getAutoColorScheme: jest.fn(),
  useThemesStore: jest.fn()
}));

describe('useSmarticoTheme', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useThemesStore as unknown as jest.Mock).mockReturnValue({
      colorScheme: {
        activeColorScheme: 'light'
      }
    });

    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {
        themes: {
          light: 'light-theme',
          dark: 'dark-theme'
        }
      }
    });

    (getAutoColorScheme as jest.Mock).mockReturnValue('light');
  });

  it('should return theme for active color scheme', () => {
    const { result } = renderHook(() => useSmarticoTheme());

    const [theme, themeRef] = result.current;

    expect(theme).toBe('light-theme');
    expect(themeRef.current).toBe(null);
  });

  it('should return dark theme when dark scheme is active', () => {
    (useThemesStore as unknown as jest.Mock).mockReturnValue({
      colorScheme: {
        activeColorScheme: 'dark'
      }
    });

    const { result } = renderHook(() => useSmarticoTheme());

    const [theme] = result.current;

    expect(theme).toBe('dark-theme');
  });

  it('should use auto color scheme when COLOR_SCHEME_AUTO is active', () => {
    (useThemesStore as unknown as jest.Mock).mockReturnValue({
      colorScheme: {
        activeColorScheme: COLOR_SCHEME_AUTO
      }
    });

    (getAutoColorScheme as jest.Mock).mockReturnValue('dark');

    const { result } = renderHook(() => useSmarticoTheme());

    const [theme] = result.current;

    expect(theme).toBe('dark-theme');
    expect(getAutoColorScheme).toHaveBeenCalled();
  });

  it('should handle missing themes', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {}
    });

    const { result } = renderHook(() => useSmarticoTheme());

    const [theme] = result.current;

    expect(theme).toBe('');
  });

  it('should return empty string when theme for current scheme is missing', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {
        themes: {
          light: 'light-theme'
          // dark theme is missing
        }
      }
    });

    (useThemesStore as unknown as jest.Mock).mockReturnValue({
      colorScheme: {
        activeColorScheme: 'dark'
      }
    });

    const { result } = renderHook(() => useSmarticoTheme());

    const [theme] = result.current;

    expect(theme).toBe('');
  });
});
