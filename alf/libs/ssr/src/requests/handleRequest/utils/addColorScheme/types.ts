import { ColorMode, ColorScheme } from '../../../../types/types';

export interface BaseColorSchemeProps {
  DEFAULT_COLOR_SCHEME?: ColorMode;
  AVAILABLE_COLOR_SCHEMES?: ColorScheme[];
  cookies?: {
    COLOR_SCHEME?: ColorScheme;
    SELECTED_COLOR_MODE?: ColorMode;
  };
}
