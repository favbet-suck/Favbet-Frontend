import { COLOR_SCHEME_PLUGS } from '../../../../constants';
import { Markup, Theme } from '../../../../types/types';
import { getColorScheme } from './utils/getColorScheme';
import { BaseColorSchemeProps } from './types';

interface AddColorSchemeParams extends BaseColorSchemeProps {
  CSS_THEME: Theme;
  responseData: string;
}

export const addColorScheme = ({
  CSS_THEME,
  DEFAULT_COLOR_SCHEME,
  AVAILABLE_COLOR_SCHEMES,
  cookies,
  responseData
}: AddColorSchemeParams): Markup => {
  const colorScheme = getColorScheme({
    DEFAULT_COLOR_SCHEME,
    AVAILABLE_COLOR_SCHEMES,
    cookies
  });

  const activeThemeRegex = new RegExp(COLOR_SCHEME_PLUGS.ACTIVE_THEME, 'g');
  const activeColorSchemeRegex = new RegExp(
    COLOR_SCHEME_PLUGS.ACTIVE_COLOR_SCHEME,
    'g'
  );

  return responseData
    .replace(
      '<body',
      `<body class="${CSS_THEME} ${colorScheme.selectedColorMode}"`
    )
    .replace(activeThemeRegex, `${CSS_THEME}`)
    .replace(activeColorSchemeRegex, `${colorScheme.activeColorScheme}`)
    .replace(
      '<script id="ssr-data"></script>',
      `
      <script>
        window.colorScheme = ${JSON.stringify(colorScheme)};
      </script>
      `
    );
};
