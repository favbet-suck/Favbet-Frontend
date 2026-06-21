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
        <Box className={styles.generalBlock} padding="l ms" direction="column">
          <AText breed="B" size="xl" align="center" color="po_txt_color_1">
            {title}
          </AText>
          <AText
            className={styles.secondaryText}
            breed="R"
            size="m"
            color="po_txt_color_1"
            align="center"
          >
            {subtitle}
          </AText>
          <Button
            onClick={onConfirm}
            intent="secondary"
            actionType="color1"
            size="l"
            className={styles.button}
          >
            {confirm || t('formPopup.button.confirm')}
          </Button>
          <Button
            className={styles.buttonClose}
            onClick={onClose}
            intent="quaternary"
            actionType="color4"
            size="l"
          >
            {close || t('formPopup.button.close')}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};

export default ConfirmModal;
