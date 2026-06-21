import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ConfirmPopup } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useLiteMode } from '../../hooks/useLiteMode';
import { liteModeActions } from '../../store/actions';

const { SET_LITE_MODE } = liteModeActions;

export const LiteModePopup = () => {
  const liteMode = useLiteMode();

  const { t } = useI18n();
  const { liteModeConfig = {} } = useOtherSettings();
  const { liteModePopupHideHours = 24 } = liteModeConfig;

  const LITE_MODE_POPUP_SHOWN = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.LITE_MODE_POPUP_SHOWN,
    false
  );
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (!LITE_MODE_POPUP_SHOWN && !liteMode) {
      if ('connection' in navigator && navigator.connection) {
        const conn = navigator.connection;

        if (conn.saveData) {
          setShowPopup(true);
        } else if (conn.effectiveType) {
          if (
            conn.effectiveType === 'slow-2g' ||
            conn.effectiveType === '2g' ||
            conn.effectiveType === '3g'
          ) {
            setShowPopup(true);
          }
        }
      } else {
        const testDownload = async () => {
          try {
            const start = performance.now();
            const res = await fetch(
              `https://httpbin.org/stream-bytes/50000`, // ~50 KB
              { cache: 'no-store', mode: 'no-cors' }
            );
            await res.blob();
            const duration = performance.now() - start;

            if (duration > 1500) {
              setShowPopup(true);
            }
          } catch (e) {
            console.error('Download speed test failed', e);
          }
        };

        testDownload();
      }
    }
  }, []);

  const onClose = () => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.LITE_MODE_POPUP_SHOWN, true, {
      expires: new Date(
        new Date().getTime() + liteModePopupHideHours * 60 * 60 * 1000
      )
    });
    setShowPopup(false);
  };

  const onAccept = () => {
    setShowPopup(false);
    SET_LITE_MODE(!liteMode);
  };

  if (!showPopup) {
    return null;
  }
  return createPortal(
    <ConfirmPopup
      onAccept={onAccept}
      onDecline={onClose}
      onClose={onClose}
      acceptLabel={t('web.intro.message.lite.mode.turn.on')}
      message={t('web.intro.message.lite.mode.text2')}
      title={t('web.intro.message.lite.mode.text1')}
    />,
    document.body
  );
};
