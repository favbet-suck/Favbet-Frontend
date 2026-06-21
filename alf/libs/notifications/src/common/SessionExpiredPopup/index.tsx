import { useEffect, useState } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { ConfirmModal } from '@namespace/common';
import { useFullscreenDiv } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { useLogout } from '@namespace/user';

const SessionExpiredPopup = () => {
  const [isShowPopup, setIsShowPopup] = useState(true);
  const { t } = useI18n();
  const { push } = useHistory();
  const { login } = useGeneralRoutes();
  const { logout } = useLogout(() => push(login), login);
  const { SessionExpiredPopup: SessionExpired } = useThemeComponents();
  const Component = SessionExpired || ConfirmModal;

  useEffect(() => {
    if (isShowPopup) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isShowPopup]);

  const { exitFullscreen, isFullscreen } = useFullscreenDiv();

  useEffect(() => {
    if (isFullscreen) {
      exitFullscreen();
    }
  }, [isFullscreen, exitFullscreen]);

  return (
    <Component
      popupTitle={t('web.afterblockpopup.title')}
      title={t('web.afterblockpopup.description')}
      confirm={t('web.afterblockpopup.ok')}
      onConfirm={() => {
        setIsShowPopup(false);
        logout();
      }}
      textAlign="center"
      isShowClose={false}
      isBottomFullWidth={true}
    />
  );
};

export default SessionExpiredPopup;
