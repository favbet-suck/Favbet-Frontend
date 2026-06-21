import { ReactElement, useEffect } from 'react';
import { get } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT,
  COOKIES_KEYS,
  getCookie,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setCookie,
  setRootStyle,
  useSetBodyClass
} from '@namespace/helpers';
import {
  ActiveColorScheme,
  themesStoreActions,
  useThemesStore
} from '@namespace/themes';
import { useSetThemeClassToBody } from '../../hooks';

import styles from './index.module.css';

const { SET_COLOR_SCHEME } = themesStoreActions;

type newSelectedColorMode = 'dark' | 'light';

type CSSContainerProps = {
  children: ReactElement;
  CSS_THEME: string;
  className?: string;
  DEFAULT_COLOR_SCHEME?: ActiveColorScheme;
  AVAILABLE_COLOR_SCHEMES?: ActiveColorScheme[];
};

const CSSContainer = ({
  children,
  CSS_THEME,
  className,
  DEFAULT_COLOR_SCHEME = COLOR_SCHEME_LIGHT,
  AVAILABLE_COLOR_SCHEMES = [COLOR_SCHEME_LIGHT]
}: CSSContainerProps): ReactElement => {
  const { pageType, isPWA } = useDeviceStore();
  const { colorScheme } = useThemesStore();

  const {
    selectedColorMode,
    activeColorScheme,
    activeTheme: activeThemeProps = ''
  } = colorScheme;

  const otherSettings = useOtherSettings();
  const availableThemes = get(otherSettings, 'themes.availableThemes', []);
  const isCSSColorSchemeHidden = get(
    otherSettings,
    'isCSSColorSchemeHidden',
    false
  );

  const activeTheme = availableThemes.some(
    ({ name }: { name: string }) => name === CSS_THEME
  )
    ? getLocalStorageValue(LOCAL_STORAGE_KEYS.CSS_THEME, CSS_THEME)
    : CSS_THEME;
  useSetThemeClassToBody(activeTheme);

  useEffect(() => {
    let initialColorScheme: ActiveColorScheme = activeColorScheme;

    if (activeThemeProps === '') {
      const colorSchemeFromCookie = getCookie(
        COOKIES_KEYS.COLOR_SCHEME,
        DEFAULT_COLOR_SCHEME
      ) as ActiveColorScheme;

      initialColorScheme = AVAILABLE_COLOR_SCHEMES.includes(
        colorSchemeFromCookie
      )
        ? colorSchemeFromCookie
        : DEFAULT_COLOR_SCHEME;
    }

    const newSelectedColorMode =
      initialColorScheme === COLOR_SCHEME_AUTO
        ? (getCookie(
            COOKIES_KEYS.SELECTED_COLOR_MODE,
            initialColorScheme
          ) as newSelectedColorMode)
        : initialColorScheme;

    SET_COLOR_SCHEME({
      activeTheme,
      activeColorScheme: initialColorScheme,
      selectedColorMode: newSelectedColorMode
    });
    setCookie(COOKIES_KEYS.COLOR_SCHEME, initialColorScheme, { expires: 365 });
    setCookie(COOKIES_KEYS.SELECTED_COLOR_MODE, newSelectedColorMode, {
      expires: 365
    });
  }, []);

  const { setBodyClass, removeBodyClass, isClassExist } = useSetBodyClass();

  useEffect(() => {
    if (selectedColorMode) {
      if (isClassExist(COLOR_SCHEME_DARK)) {
        removeBodyClass(COLOR_SCHEME_DARK);
      }
      if (isClassExist(COLOR_SCHEME_LIGHT)) {
        removeBodyClass(COLOR_SCHEME_LIGHT);
      }

      setBodyClass(selectedColorMode);

      if (!isCSSColorSchemeHidden) {
        setRootStyle('color-scheme', selectedColorMode);
      }
    }
  }, [
    isClassExist,
    removeBodyClass,
    selectedColorMode,
    setBodyClass,
    isCSSColorSchemeHidden
  ]);

  useEffect(() => {
    if (selectedColorMode && activeColorScheme) {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      logAction(LOG_ACTIONS.THEME_COLOR, {
        themeColor: selectedColorMode,
        themeType: activeColorScheme,
        screenWidth,
        screenHeight,
        isPWA
      });
    }
  }, [activeColorScheme, selectedColorMode, isPWA]);

  return (
    <div className={`${pageType}`}>
      <div className={className ? `${className}` : `${styles.container}`}>
        {children}
      </div>
    </div>
  );
};

export default CSSContainer;
