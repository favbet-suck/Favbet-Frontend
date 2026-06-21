import { type ReactElement, type ReactNode, useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useFixScroll } from '../../hooks/useFixScroll';

import styles from './index.module.css';

const DEFAULT_BUTTONS_CONFIG = {
  CLOSE: {
    intent: 'quaternary',
    actionType: 'color4',
    size: 'l'
  },
  CONFIRM: {
    intent: 'secondary',
    actionType: 'color1',
    size: 'l'
  }
};

type ConfirmModalV2Props = {
  close?: ReactNode;
  confirm?: ReactNode;
  onClose?: () => void;
  onConfirm: () => void;
  title?: string;
  subtitle?: string;
  closeButtonConfig?: Record<string, unknown>;
  confirmButtonConfig?: Record<string, unknown>;
};

export const ConfirmModalV2 = ({
  close,
  confirm,
  onClose,
  onConfirm,
  title = '',
  subtitle = '',
  closeButtonConfig = DEFAULT_BUTTONS_CONFIG.CLOSE,
  confirmButtonConfig = DEFAULT_BUTTONS_CONFIG.CONFIRM
}: ConfirmModalV2Props): ReactElement => {
  const { t } = useI18n();

  const formPopup = useRef<HTMLDivElement | null>(null);

  useFixScroll('confirm-modal', formPopup, true);

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }} onClick={onClose}>
      <Box
        className={styles.formPopup}
        ref={formPopup}
        direction="column"
        align="center"
        gap="ms"
      >
        <Box direction="column" gap="s">
          <AText
            breed="B"
            align="center"
            color="po_txt_color_1"
            className={styles.title}
          >
            {title}
          </AText>
          <AText breed="R" size="m" color="po_txt_color_1" align="center">
            {subtitle}
          </AText>
        </Box>
        <Box direction="column" className={styles.buttonsWrapper}>
          <Button onClick={onConfirm} {...confirmButtonConfig}>
            {confirm || t('formPopup.button.confirm')}
          </Button>
          {onClose && (
            <Button onClick={onClose} {...closeButtonConfig}>
              {close || t('formPopup.button.close')}
            </Button>
          )}
        </Box>
      </Box>
    </Overlay>
  );
};
