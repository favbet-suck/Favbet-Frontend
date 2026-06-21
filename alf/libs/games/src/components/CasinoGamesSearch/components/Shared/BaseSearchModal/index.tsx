import { useRef } from 'react';
import clsx from 'clsx';
import { AText, Box, Overlay, useOnClickOutside } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { useGamesControlsZustandCtxStore } from '../../../../../gamesControlsStore';
import { usePreventScroll } from '../../../../../hooks/usePreventScroll';

import styles from './index.module.css';

type Props = {
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  icon?: string;
  classNamesConfig?: {
    modalWrapperClassName?: string;
    modalBodyClassName?: string;
  };
};

const BaseSearchModal = ({
  title,
  children,
  onClose = () => {},
  icon,
  classNamesConfig
}: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isDesktop } = useDeviceStore();
  const { isBlockGamePlayModalOpen } = useGamesControlsZustandCtxStore();
  const { modalWrapperClassName = '', modalBodyClassName = '' } =
    classNamesConfig ?? {};

  useOnClickOutside(() => {
    if (isDesktop && !isBlockGamePlayModalOpen) {
      onClose();
    }
  }, containerRef);

  usePreventScroll(true);

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box
        data-role="c-search-modal"
        direction="column"
        justify="start"
        className={clsx([styles.modalWrapper, modalWrapperClassName])}
        ref={containerRef}
      >
        <Box
          align="center"
          justify="between"
          className={styles.modalHeader}
          data-role="modal-header"
        >
          <Box align="center" data-role="title-wrapper">
            {icon && (
              <Icon
                color="txt_color_1"
                className={styles.icon}
                size="s"
                name={icon}
              />
            )}
            <AText
              bold={true}
              size="l"
              color="txt_color_1"
              className={styles.title}
              transform="uppercase"
              data-role="modal-title"
            >
              {title}
            </AText>
          </Box>

          <Box data-role="c-search-modal-close-button" onClick={onClose}>
            <Icon
              size="s"
              color="txt_color_1"
              name="icons/general/action/close"
              className={styles.closeButton}
            />
          </Box>
        </Box>
        <Box
          className={clsx([styles.modalBody, modalBodyClassName])}
          data-role="modal-body"
        >
          {children}
        </Box>
      </Box>
    </Overlay>
  );
};

export default BaseSearchModal;
