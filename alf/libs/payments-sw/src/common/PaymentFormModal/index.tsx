import { FC, ReactNode } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import {
  AText,
  ATextBreedProps,
  ATextSizeProps,
  Box,
  Overlay
} from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export interface PaymentFormModalProps {
  title?: string;
  hideModal?: () => void;
  'data-role'?: string;
  children: ReactNode;
  modalClassName?: string;
  headerClassName?: string;
  titleColor?: string;
  withCloseIcon?: boolean;
  titleBreed?: ATextBreedProps;
  titleSize?: ATextSizeProps;
}

export const PaymentFormModal: FC<PaymentFormModalProps> = ({
  title,
  hideModal = noop,
  'data-role': dataRole = 'payment-form',
  children,
  modalClassName,
  headerClassName,
  titleColor = 'po_txt_color_2',
  withCloseIcon = true,
  titleBreed = 'B',
  titleSize = 'l'
}) => (
  <Overlay
    classNames={{
      wrapperClass: styles.overlay,
      contentClass: styles.overlayContent
    }}
  >
    <Box
      className={clsx(styles.modal, modalClassName)}
      direction="column"
      onClick={(e) => e.stopPropagation()}
      data-role={`${dataRole}-modal`}
    >
      {title && (
        <Box
          padding="s s s ms"
          align="center"
          justify="between"
          className={clsx(styles.header, headerClassName)}
        >
          <AText size={titleSize} breed={titleBreed} color={titleColor}>
            {title}
          </AText>
          {withCloseIcon && (
            <Box right="xs">
              <Icon
                size="s"
                name="icons/general/action/close"
                onClick={hideModal}
                className={styles.closeIcon}
                data-role={`${dataRole}-modal-close-btn`}
              />
            </Box>
          )}
        </Box>
      )}
      <Box justify="center" align="center" padding="ms">
        {children}
      </Box>
    </Box>
  </Overlay>
);
