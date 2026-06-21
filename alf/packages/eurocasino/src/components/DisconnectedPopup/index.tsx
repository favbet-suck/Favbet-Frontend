import { ReactElement, useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const DisconnectedPopup = (): ReactElement => {
  const { t } = useI18n();
  const rootRef = useRef(null);

  useFixScroll('DisconnectedPopup', rootRef, true);

  const onReloadClick = () => {
    window.location.reload();
  };

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box direction="column" className={styles.root} ref={rootRef}>
        <Box padding="s s s m" align="center" className={styles.header}>
          <AText breed="B" size="l" color="po_txt_color_1">
            {t('app.disconnectedPopup.title')}
          </AText>
        </Box>
        <Box
          direction="column"
          gap="m"
          padding="ms m"
          className={styles.content}
        >
          <AText
            breed="R"
            size="l"
            color="po_txt_color_3"
            className={styles.description}
          >
            {t('app.disconnectedPopup.description')}
          </AText>
          <Box direction="column" gap="s">
            <Button
              className={styles.button}
              actionType="color1"
              intent="primary"
              size="l"
              onClick={onReloadClick}
            >
              {t('app.disconnectedPopup.reload')}
            </Button>
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};
