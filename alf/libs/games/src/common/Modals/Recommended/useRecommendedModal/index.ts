import { useCallback, useRef } from 'react';
import { DateTime } from 'luxon';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useModal } from '../../../../hooks';
import { getNextDaysPeriod } from '../utils/getNextDaysPeriod';
import { shouldShowRecommendedModal } from '../utils/shouldShowRecommendedModal';

export const useRecommendedModal = () => {
  const logAmplitude = useLogAmplitude();
  const { isOpen, openModal, closeModal } = useModal();

  const resolverRef = useRef<(() => void) | null>(null);

  const show = useCallback(() => {
    if (shouldShowRecommendedModal()) {
      return new Promise<void>((resolve) => {
        resolverRef.current = resolve;

        openModal();
      });
    }
    return null;
  }, [openModal]);

  const handleModalClose = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_PAGE_RECOMMENDED_POPUP_CLOSE,
      attributes: {
        action: 'close'
      }
    });
    resolverRef.current?.();
    closeModal();
  }, [closeModal, logAmplitude]);

  const onCloseNoRedirect = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_PAGE_RECOMMENDED_POPUP_CLOSE,
      attributes: {
        action: 'game_launch'
      }
    });
    closeModal();
  }, [closeModal, logAmplitude]);

  const handleDontShowAgain = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_PAGE_RECOMMENDED_POPUP_CLOSE,
      attributes: {
        action: 'dont_show_again'
      }
    });

    setLocalStorageValue(
      LOCAL_STORAGE_KEYS.DO_NOT_SHOW_RECOMMENDED_MODAL_INFO,
      JSON.stringify({
        userActionTimestamp: DateTime.now(),
        dontShowAgainDays: getNextDaysPeriod()
      })
    );

    resolverRef.current?.();
    closeModal();
  }, [closeModal, logAmplitude]);

  return {
    isOpen,
    show,
    handleModalClose,
    handleDontShowAgain,
    onCloseNoRedirect,
    resolverRef
  };
};
