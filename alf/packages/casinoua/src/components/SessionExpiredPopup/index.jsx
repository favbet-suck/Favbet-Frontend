import { useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const SessionExpiredPopup = ({ onConfirm }) => {
  const { t } = useI18n();
  const rootRef = useRef();
  const { isDesktop } = useDeviceStore();

  useFixScroll('SessionExpiredPopup', rootRef, true);

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <img
        src={`/images/disconnectedPopup/${
          isDesktop ? 'desktop-bg.png' : 'mobile-bg.png'
        }`}
        alt="bg"
        className={styles.bgImage}
      />
      <Box
        gap="l"
        padding="0 m"
        direction="column"
        align="center"
        ref={rootRef}
      >
        <Image className={styles.alien} name="general/alien" />
        <Box gap="m" direction="column" align="center">
          <AText
            color="txt_color_1"
            align="center"
            breed="RU"
            className={styles.title}
          >
            {t('web.disconnectedpopup.title')}
          </AText>
          <AText
            color="txt_color_1"
            align="center"
            breed="R"
            className={styles.description}
          >
            {t('web.disconnectedpopup.description')}
          </AText>
        </Box>
        <Button
          className={styles.button}
          actionType="color4"
          isNextButton={true}
          onClick={onConfirm}
          size="xl"
        >
          <AText size="xl" breed="B">
            {t('web.disconnectedpopup.reload')}
          </AText>
        </Button>
      </Box>
    </Overlay>
  );
};

export default SessionExpiredPopup;
