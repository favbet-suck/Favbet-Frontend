import { MutableRefObject, useMemo, useRef } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  COLOR_SCHEME_AUTO,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';
import { getAutoColorScheme, useThemesStore } from '@namespace/themes';

type SmarticoThemeReturn = [string, MutableRefObject<string | null>];

export const useSmarticoTheme = (): SmarticoThemeReturn => {
  const { colorScheme } = useThemesStore();
  const { activeColorScheme } = colorScheme;
  const { smarticoWidgetSettings = {} } = useOtherSettings();
  const { themes } = smarticoWidgetSettings;
  const isTester = getLocalStorageValue(LOCAL_STORAGE_KEYS.TESTER);

  const themeRef = useRef<string | null>(null);

  const newTheme = useMemo((): string => {
    if (!themes) {
      return '';
    }

    const favScheme = `${
      activeColorScheme === COLOR_SCHEME_AUTO
        ? getAutoColorScheme()
        : activeColorScheme
    }${isTester ? '_test' : ''}`;

    return themes?.[favScheme] || '';
  }, [activeColorScheme, isTester, themes]);

  return [newTheme, themeRef];
};
