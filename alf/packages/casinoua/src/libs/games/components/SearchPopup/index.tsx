import { useCallback, useEffect, useRef, useState } from 'react';
import { useOnClickOutside } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { CasinoTypeUnion, IGamesConfig } from '@namespace/games/src/types';
import {
  NOTIFICATION_TYPES,
  useGetNotificationByType
} from '@namespace/notifications';
import { Content } from './Content';
import { DropDown } from './DropDown';

import styles from './index.module.css';

type SearchPopupProps = {
  onClose: () => void;
  isOpen: boolean;
  casinoType: CasinoTypeUnion;
  config: IGamesConfig;
};

export const SearchPopup = ({
  onClose,
  isOpen,
  casinoType,
  config
}: SearchPopupProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDesktop } = useDeviceStore();
  // FYI: was easier pass callback for analytics vs move filters state up, might reconsider
  const [handleGoBackClick, setHandleGoBackClick] = useState<
    (() => void) | null
  >();
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const notification = useGetNotificationByType(
    NOTIFICATION_TYPES.DEPOSIT_ON_GAME_LAUNCH
  );

  const isDepositOnGameLaunchNotificationShown = notification?.isShown;

  const handleClose = useCallback(() => {
    if (handleGoBackClick) {
      handleGoBackClick();
    } else {
      onClose();
    }
  }, [handleGoBackClick, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useOnClickOutside(() => {
    if (isDesktop && !isDepositOnGameLaunchNotificationShown) {
      handleClose();
    }
  }, containerRef);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className={`${styles.overlay} ${isFilterDrawerOpen ? styles.overlayHighZIndex : ''}`}
      />
      <div
        ref={containerRef}
        className={isFilterDrawerOpen ? styles.containerHighZIndex : ''}
      >
        <DropDown onClose={handleClose}>
          <Content
            casinoType={casinoType}
            config={config}
            onHandleGoBackClickChange={setHandleGoBackClick}
            onDrawerStateChange={setIsFilterDrawerOpen}
          />
        </DropDown>
      </div>
    </>
  );
};
