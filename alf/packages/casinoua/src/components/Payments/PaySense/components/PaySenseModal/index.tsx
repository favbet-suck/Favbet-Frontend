import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { Divider } from '../Divider';

import styles from './index.module.css';

type PaySenseModalProps = {
  qrCodeImage: string;
  redirectUrl: string;
  hideModal: () => void;
};

export const PaySenseModal = ({
  qrCodeImage,
  redirectUrl,
  hideModal
}: PaySenseModalProps) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();

  const src = `data:image/png;base64, ${qrCodeImage}`;

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.overlay,
        contentClass: styles.overlayContent
      }}
    >
      <Box
        className={styles.modal}
        direction="column"
        onClick={(e) => e.stopPropagation()}
        data-role="paysense-modal"
      >
        <Box
          padding="s s s ms"
          align="center"
          justify="between"
          className={styles.header}
        >
          <AText size="l" breed="B" color="txt_color_1">
            {t('web.personaloffice.balance.paysense.popup.title')}
          </AText>
          <Box right="xs">
            <Icon
              size="s"
              name="icons/general/action/close"
              color="txt_color_1"
              onClick={hideModal}
              className={styles.closeIcon}
              data-role="paysense-modal-close-button"
            />
          </Box>
        </Box>

        <Box
          direction="column"
          justify="center"
          align="center"
          padding="m m ms m"
          gap="m"
        >
          <AText align="center" color="po_text_color_1">
            {t('web.personaloffice.balance.paysense.popup.notification')}
          </AText>

          <img src={src} alt="QR Code" className={styles.qrCode} />

          {isMobile && (
            <>
              <Divider />
              <Button
                to={redirectUrl}
                component={LocalizedLink}
                className={styles.button}
              >
                {t('web.personaloffice.balance.paysense.button.label')}
              </Button>
            </>
          )}
        </Box>
      </Box>
    </Overlay>
  );
};
