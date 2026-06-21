import { ReactElement } from 'react';
import { get } from 'lodash-es';
import { Box } from '@alf/uikit';
import { SelectOnChangeDataType } from '@alf/uikit/src/components/Select/types';
import { useOtherSettings } from '@namespace/cms';
import {
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue,
  useSetBodyClass
} from '@namespace/helpers';
import { themesStoreActions, useThemesStore } from '@namespace/themes';
import { ThemesSelect } from './components/ThemesSelect';

import styles from './index.module.css';

const { SET_COLOR_SCHEME } = themesStoreActions;

export const ThemesSwitcher = (): ReactElement | null => {
  const { colorScheme } = useThemesStore();
  const activeTheme = colorScheme.activeTheme ?? 'light';
  const otherSettings = useOtherSettings();
  const availableThemes = get(otherSettings, 'themes.availableThemes', []);
  const { setBodyClass, removeBodyClass } = useSetBodyClass();

  const setCssTheme = ({ value: theme }: SelectOnChangeDataType) => {
    removeBodyClass(activeTheme);

    const nextTheme = String(theme);
    setBodyClass(nextTheme);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.CSS_THEME, nextTheme);
    SET_COLOR_SCHEME({
      ...colorScheme,
      activeTheme: nextTheme
    });
  };

  if (availableThemes.length === 0) {
    return null;
  }

  return (
    <Box justify="center" className={`${styles.wrapper}`}>
      <ThemesSelect
        data-role="theme-switcher"
        activeTheme={activeTheme}
        onChange={setCssTheme}
        availableThemes={availableThemes}
        classNames={{
          containerClass: styles.select,
          triggerContentClass: styles.triggerContent,
          triggerContentTitleClass: styles.triggerContentTitle,
          arrowColor: styles.arrowColor
        }}
      />
    </Box>
  );
};
