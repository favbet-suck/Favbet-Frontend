import { useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';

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
          isDesktop ? 'desktop_bg.png' : 'mobile_bg.png'
        }`}
        alt="bg"
        className={styles.bgImage}
      />
      <Box
        gap="ms"
        direction="column"
        align="center"
        ref={rootRef}
        className={styles.contentWrapper}
      >
        <AText
          color="txt_color_1"
          align="center"
          breed="BU"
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
        <Button
          className={styles.button}
          actionType="color1"
          onClick={onConfirm}
          size="xl"
        >
          {t('web.disconnectedpopup.reload')}
        </Button>

        <img
          className={styles.rayDecor}
          alt="ray"
          src="/images/disconnectedPopup/ray.png"
        />
      </Box>
    </Overlay>
  );
};

export default SessionExpiredPopup;
