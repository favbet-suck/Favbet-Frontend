import { useRef } from 'react';
import { noop } from 'lodash-es';
import { AText, Box, Overlay, useOnClickOutside } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { MODAL_FORM_VIEW_TYPES } from '@namespace/payments-sw';

import styles from './index.module.css';

export type PaymentFormModalProps = {
  title?: string;
  hideModal?: () => void;
  children?: React.ReactNode;
  modalType?: (typeof MODAL_FORM_VIEW_TYPES)[keyof typeof MODAL_FORM_VIEW_TYPES];
};

export const PaymentFormModal = ({
  title,
  hideModal = noop,
  children,
  modalType
}: PaymentFormModalProps) => {
  const isMoreOptionsModal = modalType === MODAL_FORM_VIEW_TYPES.MORE_OPTIONS;
  const containerRef = useRef(null);

  useOnClickOutside(() => {
    if (isMoreOptionsModal) {
      hideModal();
    }
  }, containerRef);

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
        ref={containerRef}
      >
        {title && (
          <Box
            padding="s m s ms"
            align="center"
            justify="between"
            className={styles.header}
          >
            <AText size="l" breed="B" color="po_subheader_txt_color_1">
              {title}
            </AText>
            <Box>
              <Icon
                size="s"
                name="icons/general/action/close"
                color="btn_close_dark_color"
                onClick={hideModal}
                className={styles.closeIcon}
              />
            </Box>
          </Box>
        )}

        <Box
          justify="center"
          align="center"
          {...(!isMoreOptionsModal ? { padding: 'm' } : {})}
        >
          {children}
        </Box>
      </Box>
    </Overlay>
  );
};
