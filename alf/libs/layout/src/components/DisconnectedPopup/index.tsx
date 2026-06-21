import { ReactElement, useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';

import styles from './index.module.css';

type DisconnectedPopupProps = {
  setIsDisconnected: (value: boolean) => void;
};

export const DisconnectedPopup = ({
  setIsDisconnected
}: DisconnectedPopupProps): ReactElement => {
  const { t } = useI18n();
  const rootRef = useRef(null);
  const { DisconnectedPopup: PartnerDisconnectedPopup } = useThemeComponents();

  useFixScroll('DisconnectedPopup', rootRef, true);

  const onReloadClick = () => {
    window.location.reload();
  };

  const onCancelClick = () => {
    setIsDisconnected(false);
  };

  if (PartnerDisconnectedPopup) {
    return <PartnerDisconnectedPopup />;
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box direction="column" className={styles.root} ref={rootRef}>
        <Box padding="0 ms" align="center" className={styles.header}>
          <AText breed="B" size="l" color="pop_up_headline_on_surface">
            {t('app.disconnectedPopup.title')}
          </AText>
        </Box>
        <Box
          direction="column"
          gap="ms"
          padding="ms"
          className={styles.content}
        >
          <AText
            breed="R"
            size="m"
            color="po_txt_color_1"
            className={styles.description}
          >
            {t('app.disconnectedPopup.description')}
          </AText>
          <Box direction="column" gap="s">
            <Button
              actionType="color1"
              intent="primary"
              size="l"
              onClick={onReloadClick}
            >
              {t('app.disconnectedPopup.reload')}
            </Button>
            <Button
              actionType="color1"
              intent="quaternary"
              size="l"
              onClick={onCancelClick}
            >
              {t('app.disconnectedPopup.cancel')}
            </Button>
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};
