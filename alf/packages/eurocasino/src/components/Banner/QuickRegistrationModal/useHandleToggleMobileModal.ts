import type { TouchEvent as ReactTouchEvent } from 'react';
import { useCallback, useRef, useState } from 'react';

const SWIPE_TRIGGER_DISTANCE_PX = 20; // distance required to trigger open/close

export const useHandleToggleMobileModal = () => {
  const [isQuickRegistrationOpened, setIsQuickRegistrationOpened] =
    useState(false);

  const toggleQuickRegistration = useCallback(() => {
    setIsQuickRegistrationOpened((prev) => !prev);
  }, []);

  const touchStartXRef = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: ReactTouchEvent) => {
    touchStartXRef.current = e.nativeEvent.changedTouches[0]?.clientX;
  }, []);

  const handleTouchEnd = useCallback((e: ReactTouchEvent) => {
    const startX = touchStartXRef.current ?? 0;
    const endX = e.nativeEvent.changedTouches[0]?.clientX;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) >= SWIPE_TRIGGER_DISTANCE_PX) {
      // if deltaX < 0 - swipe was from right to left (open quickRegistration)
      // if deltaX > 0 - swipe was from left to right (close quickRegistration)
      setIsQuickRegistrationOpened(deltaX < 0);
    }
    touchStartXRef.current = null;
  }, []);

  return {
    isQuickRegistrationOpened,
    toggleQuickRegistration,
    handleTouchStart,
    handleTouchEnd
  };
};
