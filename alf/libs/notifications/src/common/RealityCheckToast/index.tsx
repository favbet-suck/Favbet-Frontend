import { useCallback, useEffect } from 'react';
import { Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings, useResponsibleGamblingV2 } from '@namespace/cms';
import { useFullscreenDiv } from '@namespace/helpers';
import { useLogout } from '@namespace/user';
import { NotificationBody } from './NotificationBody';

import styles from './NotificationBody/index.module.css';

type NotificationProps = {
  title: [string, string];
  body: [string, string];
};

type RealityCheckToastProps = {
  notificationProps: NotificationProps;
  onClose: () => void;
};

const handleLogOutSuccess = (id: number) =>
  logAction(LOG_ACTIONS.REALITY_CHECK_LOGOUT, { userId: id });

const RealityCheckToast = ({
  onClose,
  notificationProps
}: RealityCheckToastProps) => {
  const { logout } = useLogout(handleLogOutSuccess);
  const { isNeedOverlay = false } = useOtherSettings();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();
  const { title, body } = notificationProps;

  const clearOverlay = () => {
    document.body.style.overflow = 'auto';
  };

  const { exitFullscreen, isFullscreen } = useFullscreenDiv();

  useEffect(() => {
    if (isFullscreen) {
      exitFullscreen();
    }
  }, [isFullscreen, exitFullscreen]);

  const handleContinue = useCallback(() => {
    logAction(LOG_ACTIONS.REALITY_CHECK_CONTINUE);
    clearOverlay();
    return onClose();
  }, [onClose]);

  const handleLogOut = useCallback(() => {
    clearOverlay();
    return logout();
  }, [logout]);

  if (isNeedOverlay) {
    document.body.style.overflow = 'hidden';
  }

  const RealityToastComponent = (
    <NotificationBody
      logout={handleLogOut}
      handleContinue={handleContinue}
      body={body}
      title={title}
      responsibleGamblingV2={isResponsibleGamblingV2}
      onClose={onClose}
    />
  );

  return isNeedOverlay ? (
    <Overlay classNames={{ wrapperClass: styles.overlayScroll }}>
      {RealityToastComponent}
    </Overlay>
  ) : (
    RealityToastComponent
  );
};

export default RealityCheckToast;
