import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT
} from '@namespace/helpers';
import { getColorScheme } from './index';

describe('getColorScheme', () => {
  it('returns correct values for a successful case', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: {
        COLOR_SCHEME: COLOR_SCHEME_DARK,
        SELECTED_COLOR_MODE: COLOR_SCHEME_DARK
      }
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_DARK,
      selectedColorMode: COLOR_SCHEME_DARK
    });
  });

  it('falls back to DEFAULT_COLOR_SCHEME if COLOR_SCHEME in cookies is not in AVAILABLE_COLOR_SCHEMES', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: {
        COLOR_SCHEME: COLOR_SCHEME_LIGHT, // COLOR_SCHEME_LIGHT is not in AVAILABLE_COLOR_SCHEMES
        SELECTED_COLOR_MODE: COLOR_SCHEME_DARK
      }
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_DARK, // Falls back to DEFAULT_COLOR_SCHEME
      selectedColorMode: COLOR_SCHEME_DARK
    });
  });

  it('falls back to DEFAULT_COLOR_SCHEME if COLOR_SCHEME is missing in cookies', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: {} // No COLOR_SCHEME in cookies
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_DARK, // Uses DEFAULT_COLOR_SCHEME
      selectedColorMode: COLOR_SCHEME_DARK
    });
  });

  it('uses SELECTED_COLOR_MODE when activeColorScheme is COLOR_SCHEME_AUTO', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK, COLOR_SCHEME_AUTO],
      cookies: {
        COLOR_SCHEME: COLOR_SCHEME_AUTO,
        SELECTED_COLOR_MODE: COLOR_SCHEME_LIGHT
      }
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_AUTO,
      selectedColorMode: COLOR_SCHEME_LIGHT // SELECTED_COLOR_MODE is used
    });
  });

  it('falls back to DEFAULT_COLOR_SCHEME if AVAILABLE_COLOR_SCHEMES is empty', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [], // No available schemes
      cookies: {
        COLOR_SCHEME: COLOR_SCHEME_LIGHT
      }
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_DARK, // Uses DEFAULT_COLOR_SCHEME
      selectedColorMode: COLOR_SCHEME_DARK
    });
  });

  it('falls back to DEFAULT_COLOR_SCHEME if cookies.COLOR_SCHEME is undefined', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: {
        SELECTED_COLOR_MODE: COLOR_SCHEME_LIGHT
      }
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_DARK, // Uses DEFAULT_COLOR_SCHEME
      selectedColorMode: COLOR_SCHEME_DARK
    });
  });

  it('falls back to DEFAULT_COLOR_SCHEME if cookies is undefined', () => {
    const result = getColorScheme({
      DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
      AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK],
      cookies: undefined // Simulating missing cookies
    });

    expect(result).toEqual({
      activeColorScheme: COLOR_SCHEME_DARK, // Uses DEFAULT_COLOR_SCHEME
      selectedColorMode: COLOR_SCHEME_DARK
    });
  });
});
