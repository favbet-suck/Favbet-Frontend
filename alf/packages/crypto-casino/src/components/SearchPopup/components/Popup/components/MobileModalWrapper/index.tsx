import { ReactNode, useEffect } from 'react';
import clsx from 'clsx';
import { Box, Overlay, useBottomSheetDrag } from '@alf/uikit';

import styles from './index.module.css';

type MobileModalWrapperProps = {
  onClose: () => void;
  onDragClose?: () => void;
  isMobile: boolean;
  isClosing?: boolean;
  onAnimationEnd?: () => void;
  children: ReactNode;
};

export const MobileModalWrapper = ({
  onClose,
  onDragClose,
  isMobile,
  isClosing = false,
  onAnimationEnd,
  children
}: MobileModalWrapperProps) => {
  const { sheetRef, overlayRef, dragHandleProps } = useBottomSheetDrag({
    onClose: onDragClose ?? onClose
  });

  useEffect(() => {
    if (isMobile) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      if (isMobile) {
        document.body.style.overflow = 'auto';
      }
    };
  }, [isMobile]);

  if (!isMobile) {
    return children;
  }

  return (
    <Overlay
      wrapperRef={overlayRef}
      onClick={onClose}
      classNames={{
        wrapperClass: styles.overlay,
        contentClass: styles.overlayContent
      }}
    >
      <div
        className={clsx(styles.sheet, isClosing && styles.closing)}
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={(e) => {
          if (isClosing && e.target === e.currentTarget) {
            onAnimationEnd?.();
          }
        }}
      >
        <Box
          align="center"
          justify="center"
          className={styles.dragHandleArea}
          {...dragHandleProps}
        >
          <Box className={styles.dragHandle} />
        </Box>
        {children}
      </div>
    </Overlay>
  );
};
