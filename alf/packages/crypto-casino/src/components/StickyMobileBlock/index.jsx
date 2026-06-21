import {
  cloneElement,
  isValidElement,
  useLayoutEffect,
  useRef,
  useState
} from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useFiltersSticky } from '../../libs/games/hooks/useFiltersSticky';
import { useStickyPositionController } from '../../libs/games/hooks/useStickyPositionController';

import styles from './index.module.css';

export const StickyMobileBlock = ({ children }) => {
  const { isDesktop } = useDeviceStore();

  const blockRef = useRef(null);
  const [wrapperTop, setWrapperTop] = useState(0);

  const [sticky] = useFiltersSticky({ ref: blockRef });

  const { isFixed, scrolled, filtersRef, isFade } = useStickyPositionController(
    {
      sticky,
      wrapperTop
    }
  );

  useLayoutEffect(() => {
    const updateWrapperTop = () => {
      if (!blockRef.current) {
        return;
      }

      const rect = blockRef.current.getBoundingClientRect();
      const absoluteTop = rect.top + window.scrollY;

      setWrapperTop(absoluteTop);
    };

    updateWrapperTop();

    window.addEventListener('resize', updateWrapperTop);
    return () => window.removeEventListener('resize', updateWrapperTop);
  }, []);

  const stickyChild = isValidElement(children)
    ? cloneElement(children, {
        isStickyType: true
      })
    : children;

  return (
    <Box ref={blockRef} className={styles.parentBlock}>
      <Box
        className={clsx([
          styles.container,
          !sticky || isDesktop ? styles.isVisible : styles.isHidden
        ])}
      >
        {children}
      </Box>

      {!isDesktop && (
        <Box
          ref={filtersRef}
          className={clsx([
            styles.container,
            sticky ? styles.isVisible : styles.isHidden,
            isFixed ? styles.isFixed : styles.isAbsolute,
            isFade && styles.isFade
          ])}
          style={{ '--scrolled': `${scrolled || 0}px` }}
        >
          {stickyChild}
        </Box>
      )}
    </Box>
  );
};
