import { useEffect } from 'react';
import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { themesStoreActions } from '@namespace/themes';

const { SET_COLOR_SCHEME } = themesStoreActions;

export const ThemeDecorator = (Story, { globals: { theme } }) => {
  const [, colorScheme] = theme.split('_');

  useEffect(() => {
    SET_COLOR_SCHEME({
      activeTheme: theme,
      activeColorScheme: colorScheme || COLOR_SCHEME_DARK
    });
  }, [theme, colorScheme]);

  return <Story />;
};
