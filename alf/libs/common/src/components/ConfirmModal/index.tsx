import clsx from 'clsx';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';

import styles from './index.module.css';

export const ConfirmModal = ({
  onClose,
  onConfirm,
  popupTitle,
  title,
  subtitle,
  confirm,
  close,
  textAlign = 'left',
  isShowClose = true,
  isBottomFullWidth = false,
  'data-role': dataRole = '',
  ...rest
}: {
  onClose: () => void;
  onConfirm: () => void;
  popupTitle?: string;
  title: string;
  subtitle: string;
  confirm: string;
  close: string;
  textAlign?: 'left' | 'right' | 'center';
  isShowClose?: boolean;
  isBottomFullWidth?: boolean;
  'data-role'?: string;
}) => {
  const { t } = useI18n();

  const { ConfirmModal: PartnerConfirmModal } = useThemeComponents();

  if (PartnerConfirmModal) {
    return (
      <PartnerConfirmModal
        onClose={onClose}
        onConfirm={onConfirm}
        title={title}
        subtitle={subtitle}
        confirm={confirm}
        close={close}
        {...rest}
      />
    );
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }} onClick={onClose}>
      <Box
        data-testid="confirm-modal"
        data-role={`confirm-modal${dataRole ? `_${dataRole}` : ''}`}
        className={clsx([
          styles.formPopup,
          isBottomFullWidth && styles.bottomFullWidth
        ])}
        direction="column"
        align="center"
      >
        <Box className={styles.title} align="center" padding="s ms">
          <AText
            data-role="confirm-modal-popup-title"
            breed="B"
            size="l"
            color="po_txt_color_2"
          >
            {popupTitle || t('web.personaloffice.bonuses.confirmdialog.title')}
          </AText>
        </Box>
        <Box className={styles.generalBlock} padding="l ms" direction="column">
          {title && (
            <AText
              data-role="confirm-modal-title"
              breed="B"
              size="l"
              color="txt_color_3"
              align={textAlign}
            >
              {title}
            </AText>
          )}
          {subtitle && (
            <AText
              data-role="confirm-modal-subtitle"
              className={styles.secondaryText}
              breed="R"
              size="m"
              color="txt_color_7"
              align={textAlign}
            >
              {subtitle}
            </AText>
          )}
          <Box padding="m 0 0 0" direction="column">
            <Button
              data-testid="confirm-modal-confirm-button"
              data-role="confirm-modal-confirm-button"
              onClick={onConfirm}
              intent="primary"
              actionType="color1"
              size="l"
              className={styles.button}
            >
              {confirm || t('formPopup.button.confirm')}
            </Button>
            {isShowClose && (
              <Button
                data-testid="confirm-modal-close-button"
                data-role="confirm-modal-close-button"
                onClick={onClose}
                intent="quaternary"
                actionType="color1"
                size="l"
              >
                {close || t('formPopup.button.close')}
              </Button>
            )}
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};
