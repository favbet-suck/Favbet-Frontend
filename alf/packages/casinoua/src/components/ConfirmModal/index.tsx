import { useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type ConfirmModalProps = {
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  subtitle?: string;
  confirm?: string;
  close?: string;
};
// TODO: Replace with ConfirmModalV2 (examples: eg1, cc2)
const ConfirmModal: React.FC<ConfirmModalProps> = ({
  onClose,
  onConfirm,
  title = '',
  subtitle = '',
  confirm,
  close
}) => {
  const { t } = useI18n();

  const formPopup = useRef(null);

  useFixScroll('confirm-modal', formPopup, true);

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }} onClick={onClose}>
      <Box
        className={styles.formPopup}
        ref={formPopup}
        direction="column"
        align="center"
      >
        <Box className={styles.generalBlock} padding="ms" direction="column">
          <AText breed="B" size="l" align="center" color="txt_color_3">
            {title}
          </AText>
          <AText
            className={styles.secondaryText}
            breed="R"
            size="m"
            color="txt_color_7"
            align="center"
          >
            {subtitle}
          </AText>
          <Button
            onClick={onConfirm}
            intent="primary"
            actionType="color1"
            size="l"
            className={styles.button}
          >
            {confirm || t('formPopup.button.confirm')}
          </Button>
          <Button
            onClick={onClose}
            intent="quaternary"
            actionType="color2"
            size="l"
            className={styles.closeBtn}
          >
            {close || t('formPopup.button.close')}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};

export default ConfirmModal;
