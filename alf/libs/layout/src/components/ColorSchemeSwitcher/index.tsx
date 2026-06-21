import { ReactElement, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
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

type ColorSchemeSwitcherProps = {
  id: string;
  className: string;
};

const ColorSchemeSwitcher = ({
  id,
  className
}: ColorSchemeSwitcherProps): ReactElement => {
  const {
    colorScheme: { activeColorScheme },
    setColorScheme
  } = useColorScheme();
  const [active, setActive] = useState(activeColorScheme);
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { margin = 'm' } = config;
  const isActive = (value = '') => {
    return value === active;
  };
  const { pageType } = useDeviceStore();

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
      icon: 'icons/general/color_scheme/auto'
    },
    {
      type: COLOR_SCHEME_DARK,
      icon: 'icons/general/color_scheme/dark'
    }
  ];

  return (
    <Box
      data-role="c-colorSchemeSwitcher"
      margin={margin}
      align="center"
      direction="column"
      className={className}
    >
      <Box
        data-role="c-colorSchemeSwitcher-wrapper"
        align="start"
        justify="center"
        className={styles.title}
      >
        <AText breed="R" size="xs" color="footer_txt_1">
          {t(`web.settings.theme.${activeColorScheme}.${pageType}`)}
        </AText>
      </Box>
      <Box align="center" justify="between" className={styles.container}>
        {themeIconsData.map(({ type, icon }) => (
          <Box
            data-role={`c-colorSchemeSwitcher-${type}`}
            key={type}
            align="center"
            justify="center"
            className={`${styles.theme} ${
              isActive(type) ? `${styles.active}` : ''
            }`}
          >
            <Icon
              className={styles.themeIcon}
              onClick={onClick(type)}
              size="xl"
              color={isActive(type) ? 'footer_bg_color_1' : 'footer_txt_1'}
              name={icon}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ColorSchemeSwitcher;
