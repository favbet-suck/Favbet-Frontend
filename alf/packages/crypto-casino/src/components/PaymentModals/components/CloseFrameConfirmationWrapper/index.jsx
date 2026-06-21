import { useRef } from 'react';
import clsx from 'clsx';
import { Box, Button, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { SupportButton } from '../SupportButton';

import styles from './index.module.css';

const defaultTranslationKeys = {
  accept: 'web.payment.close.confirmation.button.accept',
  cancel: 'web.payment.close.confirmation.button.cancel'
};

export const CloseFrameConfirmationWrapper = ({
  onClosePayment,
  onAccept,
  onCloseConfirmation,
  hideCloseIcon = false,
  buttonsTranslationKeys = defaultTranslationKeys,
  classNames = {},
  children
}) => {
  const { t } = useI18n();

  const {
    containerClassName = '',
    overlayClassName = '',
    buttonsContainerClassName = '',
    buttonClassName = ''
  } = classNames;

  const {
    accept: acceptButtonTranslationKey,
    cancel: cancelButtonTranslationKey
  } = buttonsTranslationKeys;

  const rootRef = useRef();

  const { isDesktop } = useDeviceStore();

  useFixScroll('CloseFrameConfirmation', rootRef, true);

  return (
    <Overlay
      classNames={{
        wrapperClass: clsx(styles.overlay, overlayClassName)
      }}
      {...(!isDesktop && { onClick: onCloseConfirmation })}
    >
      <Box
        ref={rootRef}
        direction="column"
        className={clsx(styles.container, containerClassName)}
        onClick={(e) => e.stopPropagation()}
      >
        {!hideCloseIcon && (
          <div className={styles.closeIcon}>
            <Icon
              size="s"
              name="icons/general/action/close"
              color="po_txt_color_1"
              onClick={onCloseConfirmation}
            />
          </div>
        )}
        {children}
        <Box
          className={clsx(styles.buttonsContainer, buttonsContainerClassName)}
        >
          <Button
            size={isDesktop ? 'm' : 'xl'}
            intent="primary"
            actionType="color1"
            onClick={onAccept || onCloseConfirmation}
            className={buttonClassName}
          >
            {t(acceptButtonTranslationKey)}
          </Button>
          <Button
            size={isDesktop ? 'm' : 'xl'}
            intent="quaternary"
            actionType="color4"
            onClick={onClosePayment}
            className={buttonClassName}
          >
            {t(cancelButtonTranslationKey)}
          </Button>
        </Box>
        {!hideCloseIcon && <SupportButton />}
      </Box>
    </Overlay>
  );
};
