import { FC, PropsWithChildren, useEffect, useRef } from 'react';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';
import { Box } from '../Box';
import { BOX_SIZES_VALUE } from '../Box/constants';

import styles from './index.module.css';

type BottomSheetPopupProps = PropsWithChildren<{
  isOpen?: boolean;
  onClose: () => void;
  gapWrapper?: keyof typeof BOX_SIZES_VALUE;
}>;

export const BottomSheetPopup: FC<BottomSheetPopupProps> = ({
  children,
  isOpen = true,
  onClose,
  gapWrapper = 'l'
}) => {
  const popupWrapperRef = useRef<HTMLDivElement>(null);
  const popupContentRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(
    (e) => {
      e.preventDefault();

      onClose();
    },
    popupContentRef,
    { passive: false }
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <Box
      className={styles.wrapper}
      ref={popupWrapperRef}
      direction="column"
      align="center"
      justify="end"
    >
      <Box
        className={styles.contentWrapper}
        ref={popupContentRef}
        direction="column"
        gap={gapWrapper}
      >
        {children}
      </Box>
    </Box>
  );
};
