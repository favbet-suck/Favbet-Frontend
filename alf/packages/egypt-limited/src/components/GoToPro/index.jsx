import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const GoToPro = () => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const { goToProButton = {} } = useOtherSettings() ?? {};
  const { isEnabled = false, link = '' } = goToProButton;
  const [playAnimation, setPlayAnimation] = useState(false);

  useEffect(() => {
    const ANIMATION_DURATION = 4000;
    const ANIMATION_INTERVAL = 10000;

    setPlayAnimation(true);

    const initialResetTimer = setTimeout(() => {
      setPlayAnimation(false);
    }, ANIMATION_DURATION);

    const intervalTimer = setInterval(() => {
      setPlayAnimation(true);

      setTimeout(() => {
        setPlayAnimation(false);
      }, ANIMATION_DURATION);
    }, ANIMATION_INTERVAL);

    return () => {
      clearTimeout(initialResetTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  const handleCLick = () => {
    window.location.href = link;
  };

  if (!isEnabled) {
    return null;
  }

  return (
    <>
      <Box
        className={styles.wrapper}
        align="center"
        justify="center"
        onClick={handleCLick}
        data-role="go-to-pro-icon-header"
      >
        <Box className={isMobile && styles.animationBtn}>
          <Icon
            name="icons/general/action/smartico_darts"
            size={isMobile ? 'l' : 'xl'}
            color="state_info"
            className={clsx(styles.icon, playAnimation && styles.iconAnimated)}
          />
          <Icon
            name="icons/general/action/smartico_arrow"
            size={isMobile ? 's' : 'm'}
            color="state_info"
            className={clsx(
              styles.iconArrow,
              playAnimation && styles.arrowAnimated
            )}
          />
        </Box>
        {!isMobile && (
          <Box className={styles.animationBtn}>
            <AText
              breed="BU"
              size="m"
              color="smartico_txt_default"
              className={styles.title}
            >
              {t('web.header.widget.title')}
            </AText>
          </Box>
        )}
      </Box>
    </>
  );
};
