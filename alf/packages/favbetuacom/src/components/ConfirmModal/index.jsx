import clsx from 'clsx';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const ConfirmModal = ({
  onClose,
  onConfirm,
  popupTitle,
  title,
  subtitle,
  confirm,
  close,
  isShowClose = true,
  'data-role': dataRole = ''
}) => {
  const { t } = useI18n();

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }} onClick={onClose}>
      <Box
        data-testid="confirm-modal"
        data-role={`confirm-modal${dataRole ? `_${dataRole}` : ''}`}
        className={styles.formPopup}
        direction="column"
        gap="ms"
        padding="0 ms"
      >
        <Box className={styles.title} align="center" padding="s 0">
          <AText
            data-role="confirm-modal-popup-title"
            breed="B"
            size="l"
            color="po_txt_color_2"
          >
            {popupTitle || t('web.personaloffice.bonuses.confirmdialog.title')}
          </AText>
        </Box>

        {title && (
          <AText
            data-role="confirm-modal-title"
            breed="B"
            size="l"
            color="txt_color_1"
          >
            {title}
          </AText>
        )}

        {subtitle && (
          <AText
            data-role="confirm-modal-subtitle"
            breed="R"
            size="m"
            color="txt_color_7"
          >
            {subtitle}
          </AText>
        )}

        <Box
          gap="s"
          margin="0 0 ms 0"
          align="center"
          className={clsx(
            styles.buttonsWrapper,
            isShowClose && styles.buttonsWrapperTwoColumn
          )}
        >
          {isShowClose && (
            <Button
              data-testid="confirm-modal-close-button"
              data-role="confirm-modal-close-button"
              onClick={onClose}
              intent="secondary"
              size="l"
              actionType="color1"
            >
              {close || t('formPopup.button.close')}
            </Button>
          )}

          <Button
            data-testid="confirm-modal-confirm-button"
            data-role="confirm-modal-confirm-button"
            onClick={onConfirm}
            intent="primary"
            size="l"
            actionType="color1"
          >
            {confirm || t('formPopup.button.confirm')}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};
