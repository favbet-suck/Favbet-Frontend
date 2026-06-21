import { useEffect } from 'react';
import {
  LOG_ACTIONS,
  logAction,
  OPTIMOVE_EVENTS,
  useLogOptimove
} from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { useThemeComponents } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { useMobilePWABanner } from '../../hooks/useMobilePWABanner';
import { DownloadPWABanner } from '../DownloadPWABanner';

export const PWA = () => {
  const logOptimove = useLogOptimove();
  const userId = useUserStore('id');
  const { isPWA } = useDeviceStore();

  const { isShowPWABanner, isShowInstructions, onSetInstructions } =
    useMobilePWABanner();

  const { InstructionsPWA = null } = useThemeComponents();

  useEffect(() => {
    const currentISODate = new Date().toISOString();

    const logInstall = () => {
      logAction(LOG_ACTIONS.PWA_INSTALL, {
        launch_date_and_time: currentISODate
      });

      logOptimove(OPTIMOVE_EVENTS.PWA_APP_INSTALLED, {
        launch_date_and_time: currentISODate,
        user_id: userId
      });
    };

    const logLastOpened = () => {
      logAction(LOG_ACTIONS.PWA_LAST_OPENED, {
        last_opened_date_and_time: currentISODate
      });

      logOptimove(OPTIMOVE_EVENTS.PWA_LAST_OPENED, {
        last_opened_date_and_time: currentISODate,
        user_id: userId
      });
    };

    window.addEventListener('appinstalled', logInstall);

    if (userId && isPWA) {
      logLastOpened();
    }

    return () => {
      window.removeEventListener('appinstalled', logInstall);
    };
  }, [userId, isPWA]);

  if (!InstructionsPWA) {
    return null;
  }

  return (
    <>
      {isShowPWABanner && <DownloadPWABanner />}
      {isShowInstructions && (
        <InstructionsPWA setInstructions={onSetInstructions} />
      )}
    </>
  );
};
