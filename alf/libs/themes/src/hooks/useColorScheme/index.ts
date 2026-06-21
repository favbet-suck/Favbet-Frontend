import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COOKIES_KEYS,
  setCookie
} from '@namespace/helpers';
import { themesStoreActions } from '../../store/actions';
import { useThemesStore } from '../../store/store';
import { ColorScheme } from '../../store/types';
import { getAutoColorScheme } from '../../utils/getAutoColorScheme';

const { SET_COLOR_SCHEME } = themesStoreActions;

const useColorScheme = () => {
  const { colorScheme } = useThemesStore();

  const setColorScheme = (
    activeColorScheme: ColorScheme['activeColorScheme']
  ) => {
    setCookie(COOKIES_KEYS.COLOR_SCHEME, activeColorScheme, { expires: 365 });

    const selectedColorMode =
      activeColorScheme === COLOR_SCHEME_AUTO
        ? getAutoColorScheme()
        : activeColorScheme;

    setCookie(COOKIES_KEYS.SELECTED_COLOR_MODE, selectedColorMode, {
      expires: 365
    });

    SET_COLOR_SCHEME({
      selectedColorMode, // dark | lite
      activeColorScheme // dark | lite | auto
    });
  };

  const isDarkModeEnabled =
    colorScheme?.selectedColorMode === COLOR_SCHEME_DARK;

  return {
    colorScheme,
    setColorScheme,
    isDarkModeEnabled
  };
};

export default useColorScheme;
