import { useEffect } from 'react';
import { Box } from '@alf/uikit';
import { useOneTapLogin } from '@namespace/auth';
import { GuestContentHeader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { ModalBanner } from './components/ModalBanner';

import styles from './index.module.css';

export const ModalLayout = ({
  children,
  modalType,
  header,
  customCloseModal,
  isEnableWelcomePack
}: {
  children: React.ReactNode;
  header: string;
  modalType: 'sign-in' | 'sign-up' | 'password-recovery';
  customCloseModal?: () => void;
  isEnableWelcomePack?: boolean;
}) => {
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { isDesktop } = useDeviceStore();
  const { close: closeModal } = useAuthorizationModal();
  const { hidePrompt } = useOneTapLogin();

  useEffect(() => {
    hidePrompt();
  }, [hidePrompt]);

  useEffect(() => {
    if (userInfoLoaded && isLoggedIn) {
      closeModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- should be called only once
  }, [userInfoLoaded]);

  const wasLeavePopupShownDuringSession = getSessionStorageValue(
    SESSION_STORAGE_KEYS.REGISTRATION_LEAVE_BONUS_POPUP_SHOWN,
    false
  );

  const handleCloseModal = () => {
    if (
      modalType === 'sign-up' &&
      isEnableWelcomePack &&
      !wasLeavePopupShownDuringSession
    ) {
      customCloseModal?.();
      return;
    }

    closeModal();
  };

  return (
    <Box className={styles.wrapper}>
      <ModalBanner modalType={modalType} customCloseModal={handleCloseModal} />
      <Box className={styles.contentWrapper}>
        <Box className={styles.content}>
          {isDesktop && (
            <Box className={styles.desktopHeader}>
              <GuestContentHeader onClose={handleCloseModal} title={header} />
            </Box>
          )}
          <Box className={styles.form}>{children}</Box>
        </Box>
      </Box>
    </Box>
  );
};
