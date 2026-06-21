import { useRef } from 'react';
import { useOnClickOutside } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import {
  NOTIFICATION_TYPES,
  useGetNotificationByType
} from '@namespace/notifications';
import { Collections } from './Collections';
import { CollectionsProvidersDropDown } from './CollectionsProvidersDropDown';

import styles from './index.module.css';

type CollectionsPopupProps = {
  onClose: () => void;
  isOpen: boolean;
  casinoType: CasinoTypeUnion;
};

export const CollectionsPopup = ({
  onClose,
  isOpen,
  casinoType
}: CollectionsPopupProps) => {
  const bodyRef = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDesktop } = useDeviceStore();

  const notification = useGetNotificationByType(
    NOTIFICATION_TYPES.DEPOSIT_ON_GAME_LAUNCH
  );

  const isDepositOnGameLaunchNotificationShown = notification?.isShown;

  useFixScroll('providerFilterDropdown', bodyRef, Boolean(isOpen));

  useOnClickOutside(() => {
    if (isDesktop && !isDepositOnGameLaunchNotificationShown) {
      onClose();
    }
  }, containerRef);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className={styles.overlay} />
      <div ref={containerRef}>
        <CollectionsProvidersDropDown ref={bodyRef} onClose={onClose}>
          <Collections casinoType={casinoType} onClose={onClose} />
        </CollectionsProvidersDropDown>
      </div>
    </>
  );
};
