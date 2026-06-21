import { ReactElement, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ActiveColorScheme, useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

const SettingsSchemeSwitcher = ({
  iconSize
}: {
  iconSize: string;
}): ReactElement => {
  const {
    colorScheme: { activeColorScheme },
    setColorScheme
  } = useColorScheme();
  const { t } = useI18n();
  const [active, setActive] = useState<ActiveColorScheme>(activeColorScheme);
  const { pageType } = useDeviceStore();

  const isActive = (value = '') => {
    return value === active;
  };

  const onClick = (scheme: ActiveColorScheme) => () => {
    setColorScheme(scheme);
    setActive(scheme);
  };

  const themeIconsData = [
    {
      type: COLOR_SCHEME_LIGHT,
      icon: 'icons/general/color_scheme/light'
    },
    {
      type: COLOR_SCHEME_AUTO,
      icon: 'icons/general/color_scheme/auto',
      opacity: 0.7
    },
    {
      type: COLOR_SCHEME_DARK,
      icon: 'icons/general/color_scheme/dark'
    }
  ];

  return (
    <Box
      data-role="settings-color-scheme-switcher"
      align="center"
      direction="column"
      className={styles.wrapper}
    >
      <Box align="center" justify="between" className={styles.container}>
        {themeIconsData.map(({ type, icon, opacity }) => (
          <Box
            data-role={`settings-color-scheme-switcher-${type}`}
            key={type}
            align="center"
            className={clsx(
              styles.theme,
              isActive(type) && styles.active,
              opacity &&
                activeColorScheme === COLOR_SCHEME_LIGHT &&
                styles.opacity
            )}
            onClick={onClick(type)}
          >
            <Icon
              className={styles.themeIcon}
              size={iconSize || 'm'}
              color={
                isActive(type) ? 'sc_txt_item_selected' : 'sc_txt_item_default'
              }
              name={icon}
            />
            <AText
              breed="BU"
              size="m"
              color={
                isActive(type) ? 'sc_txt_item_selected' : 'sc_txt_item_default'
              }
            >
              {t(`web.settings.theme.${type}.${pageType}`)}
            </AText>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default SettingsSchemeSwitcher;
