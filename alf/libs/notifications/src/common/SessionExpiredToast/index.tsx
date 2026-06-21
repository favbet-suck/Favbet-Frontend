import { ReactElement, useEffect, useRef } from 'react';
import { Notification, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useFullscreenDiv } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useLogout } from '@namespace/user';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';

type SessionExpiredToastProps = {
  notificationProps: {
    message: string | ReactElement;
  };
};

const { SESSION_EXPIRED } = POST_MESSAGE_TYPES || {};

const SessionExpiredToast = ({
  notificationProps
}: SessionExpiredToastProps) => {
  const { t } = useI18n();
  const { logout } = useLogout();
  const contRef = useRef(null);
  const { postMessage } = usePostMessage();
  const { message } = notificationProps;

  const { exitFullscreen, isFullscreen } = useFullscreenDiv();

  useEffect(() => {
    if (isFullscreen) {
      exitFullscreen();
    }
  }, [isFullscreen, exitFullscreen]);

  useFixScroll('sessionExpireCheck', contRef, true);

  const onClick = async () => {
    await logout();
    postMessage(SESSION_EXPIRED, '');
  };

  return (
    <div ref={contRef}>
      <Overlay />
      <Notification
        message={message}
        onClick={onClick}
        onClose={logout}
        buttonLabel={t('sessionExpireCheck.notice.ok')}
      />
    </div>
  );
};

export default SessionExpiredToast;
