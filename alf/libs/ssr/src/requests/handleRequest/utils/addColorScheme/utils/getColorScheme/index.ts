import { COLOR_SCHEME_AUTO, COLOR_SCHEME_LIGHT } from '@namespace/helpers';
import { ColorMode, ColorScheme } from '../../../../../../types/types';
import { BaseColorSchemeProps } from '../../types';

interface ColorSchemeResult {
  activeColorScheme: ColorScheme;
  selectedColorMode: ColorMode;
}

export const getColorScheme = ({
  DEFAULT_COLOR_SCHEME = COLOR_SCHEME_LIGHT,
  AVAILABLE_COLOR_SCHEMES = [COLOR_SCHEME_LIGHT],
  cookies
}: BaseColorSchemeProps): ColorSchemeResult => {
  const colorSchemeFromCookie = cookies?.COLOR_SCHEME || DEFAULT_COLOR_SCHEME;

  const activeColorScheme = AVAILABLE_COLOR_SCHEMES.includes(
    colorSchemeFromCookie
  )
    ? colorSchemeFromCookie
    : DEFAULT_COLOR_SCHEME;

  const selectedColorMode =
    activeColorScheme === COLOR_SCHEME_AUTO
      ? cookies?.SELECTED_COLOR_MODE || DEFAULT_COLOR_SCHEME
      : activeColorScheme;

  return {
    activeColorScheme,
    selectedColorMode
  };
};
