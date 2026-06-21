import { useEffect } from 'react';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import {
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage
} from '@namespace/widget';

const { ON_BET_INPUT_CLICK } = POST_MESSAGE_TYPES;

export const useIframeInputControl = ({ inputRef, value }) => {
  const { isDesktop } = useDeviceStore();
  const { postMessage } = usePostMessage();
  const { t } = useI18n();
  const translationsForStakePopup = {
    title: t('web.widgetStakePopup.title'),
    inputLabel: t('web.widgetStakePopup.inputLabel'),
    cancelButtonText: t('web.widgetStakePopup.cancelButtonText'),
    confirmButtonText: t('web.widgetStakePopup.confirmButtonText')
  };
  useEffect(() => {
    if (IS_WIDGET && !isDesktop) {
      const handleMouseDown = (event) => {
        event.preventDefault();
        postMessage(ON_BET_INPUT_CLICK, {
          stake: value,
          translationsForStakePopup
        });
      };

      const inputElement = inputRef.current;
      if (inputElement) {
        inputElement.addEventListener('touchstart', handleMouseDown, {
          passive: false
        });
      }

      return () => {
        if (inputElement) {
          inputElement.removeEventListener('touchstart', handleMouseDown);
        }
      };
    }
    return () => {};
  }, [IS_WIDGET, isDesktop, value]);
};
