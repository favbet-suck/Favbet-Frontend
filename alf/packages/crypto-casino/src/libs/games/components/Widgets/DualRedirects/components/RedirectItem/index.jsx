import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const RedirectItem = ({ type, route }) => {
  const { t } = useI18n();

  const { isMobile } = useDeviceStore();

  const imageSrc = isMobile
    ? `/minio/games/widget-images/${type}-mobile.webp`
    : `/minio/games/widget-images/${type}.webp`;

  return (
    <LocalizedLink to={route}>
      <Box justify="between" className={styles.wrapper}>
        <Box direction="column" className={styles.wrapperContent}>
          <AText className={styles.title} typeface="secondaryExtra">
            {t(`web.games.widget.redirects.title.${type}`)}
          </AText>
          <Box
            gap="xs"
            padding="xs 0"
            align="center"
            className={styles.description}
          >
            <AText breed="BU" size="s">
              {t(`web.games.widget.redirects.description.${type}`)}
            </AText>
            <Icon
              name="icons/general/nav/right"
              size="2xs"
              color="txt_color_1"
            />
          </Box>
        </Box>
        <img
          alt={type}
          src={imageSrc}
          className={clsx(styles.image, isMobile && styles.mobileImage)}
        />
      </Box>
    </LocalizedLink>
  );
};
