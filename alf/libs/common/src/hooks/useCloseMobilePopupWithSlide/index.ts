import type { CSSProperties, TouchEvent as ReactTouchEvent } from 'react';
import { useCallback, useRef, useState } from 'react';
import { useDeviceStore } from '@namespace/device';

const SWIPE_TRIGGER_DISTANCE_PX = 60;
const DRAG_FOLLOW_MULTIPLIER = 0.6; // how closely modal follows the finger
const CLOSE_ANIMATION_DURATION_MS = 300;

type UseCloseMobilePopupWithSlideProps = {
  closeModal: () => void;
  swipeDirectionMode: 'horizontal' | 'vertical';
  swipeTriggerDistancePx?: number;
};

const getCoordFromTouchEvent = (
  e: ReactTouchEvent,
  swipeDirectionMode: 'horizontal' | 'vertical'
) => {
  return e.nativeEvent.changedTouches[0]?.[
    swipeDirectionMode === 'horizontal' ? 'clientX' : 'clientY'
  ];
};

export const useCloseMobilePopupWithSlide = ({
  closeModal,
  swipeDirectionMode,
  swipeTriggerDistancePx = SWIPE_TRIGGER_DISTANCE_PX
}: UseCloseMobilePopupWithSlideProps) => {
  const [style, setStyle] = useState<CSSProperties>({});
  const { isDesktop } = useDeviceStore();

  const touchStartCoordRef = useRef<number | null>(null);

  const handleTouchStart = useCallback(
    (e: ReactTouchEvent) => {
      if (isDesktop) {
        return;
      }
      touchStartCoordRef.current = getCoordFromTouchEvent(
        e,
        swipeDirectionMode
      );
      setStyle({
        transition: 'none'
      });
    },
    [swipeDirectionMode, isDesktop]
  );

  const handleTouchMove = useCallback(
    (e: ReactTouchEvent) => {
      if (isDesktop) {
        return;
      }
      const startCoord = touchStartCoordRef.current ?? 0;
      const endCoord = getCoordFromTouchEvent(e, swipeDirectionMode);
      const delta = endCoord - startCoord;
      const positiveDelta = Math.max(0, delta);
      const axis = swipeDirectionMode === 'horizontal' ? 'X' : 'Y';
      const translateValue = positiveDelta * DRAG_FOLLOW_MULTIPLIER;
      setStyle({
        transition: 'none',
        transform: `translate${axis}(${translateValue}px)`
      });
    },
    [isDesktop, swipeDirectionMode]
  );

  const handleTouchEnd = useCallback(
    (e: ReactTouchEvent) => {
      if (isDesktop) {
        return;
      }
      const startCoord = touchStartCoordRef.current ?? 0;
      const endCoord = getCoordFromTouchEvent(e, swipeDirectionMode);
      const delta = endCoord - startCoord;
      const axis = swipeDirectionMode === 'horizontal' ? 'X' : 'Y';
      // if delta < 0 - swipe was in opposite direction, therefore - ignore
      if (delta < 0) {
        return;
      }
      if (Math.abs(delta) >= swipeTriggerDistancePx) {
        // swipe was from left to right (horizontal)
        // OR from top to bottom (vertical)
        // we need to close the modal
        setStyle({
          transition: `transform ${CLOSE_ANIMATION_DURATION_MS}ms ease-out`,
          transform: `translate${axis}(100%)`
        });
        window.setTimeout(() => {
          closeModal();
          setStyle({});
        }, CLOSE_ANIMATION_DURATION_MS);
      } else {
        // not enough swipe distance — snap back to origin
        setStyle({
          transition: `transform ${CLOSE_ANIMATION_DURATION_MS}ms ease-out`,
          transform: `translate${axis}(0)`
        });
      }
      touchStartCoordRef.current = null;
    },
    [isDesktop, closeModal, swipeDirectionMode, swipeTriggerDistancePx]
  );

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    style
  };
};
