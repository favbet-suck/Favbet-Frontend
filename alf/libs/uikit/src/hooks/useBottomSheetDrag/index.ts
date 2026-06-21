import { useEffect, useRef } from 'react';

const DEFAULT_CLOSE_THRESHOLD = 0.5;
const DEFAULT_VELOCITY_THRESHOLD = 500;
const DEFAULT_OVERLAY_MAX_OPACITY = 0.7;
const DEFAULT_EDGE_WIDTH = 24;
const LOCK_DISTANCE = 10;

const NONE = 'none' as const;

const DIRECTIONS = {
  VERTICAL: 'vertical',
  HORIZONTAL: 'horizontal'
} as const;

type Direction = (typeof DIRECTIONS)[keyof typeof DIRECTIONS];
type Axis = typeof NONE | Direction;
type GestureSource = Direction;

type UseBottomSheetDragOptions = {
  onClose: () => void;
  closeThreshold?: number;
  velocityThreshold?: number;
  overlayMaxOpacity?: number;
  edgeWidth?: number;
};

const applyStyle = (
  element: HTMLElement,
  transition: string,
  transform: string
) => {
  if (transition) {
    element.style.setProperty('transition', transition);
  } else {
    element.style.removeProperty('transition');
  }
  element.style.setProperty('transform', transform);
};

const setOverlayOpacity = (element: HTMLElement | null, opacity: number) => {
  if (element) {
    element.style.setProperty(
      'background',
      `rgba(0, 0, 0, ${opacity.toFixed(3)})`
    );
  }
};

const resolveAxis = (
  absX: number,
  absY: number,
  preferred: GestureSource
): Axis => {
  if (absX < LOCK_DISTANCE && absY < LOCK_DISTANCE) {
    return NONE;
  }

  if (preferred === DIRECTIONS.VERTICAL) {
    return absY >= absX ? DIRECTIONS.VERTICAL : DIRECTIONS.HORIZONTAL;
  }

  return absX >= absY ? DIRECTIONS.HORIZONTAL : DIRECTIONS.VERTICAL;
};

export const useBottomSheetDrag = ({
  onClose,
  closeThreshold = DEFAULT_CLOSE_THRESHOLD,
  velocityThreshold = DEFAULT_VELOCITY_THRESHOLD,
  overlayMaxOpacity = DEFAULT_OVERLAY_MAX_OPACITY,
  edgeWidth = DEFAULT_EDGE_WIDTH
}: UseBottomSheetDragOptions) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const edgeWidthRef = useRef(edgeWidth);
  edgeWidthRef.current = edgeWidth;

  const gestureSourceRef = useRef<GestureSource | null>(null);
  const lockedAxisRef = useRef<Axis>(NONE);
  const originXRef = useRef(0);
  const originYRef = useRef(0);
  const deltaRef = useRef(0);
  const startTimeRef = useRef(0);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const getSheetHeight = () =>
    sheetRef.current?.offsetHeight ?? window.innerHeight;
  const getScreenWidth = () => window.innerWidth;

  const setTranslateY = (translateY: number) => {
    const sheet = sheetRef.current;
    if (!sheet) {
      return;
    }

    const clamped = Math.max(0, translateY);
    applyStyle(sheet, '', `translateY(${clamped}px)`);

    const height = getSheetHeight();
    const ratio = Math.min(clamped / height, 1);
    setOverlayOpacity(overlayRef.current, overlayMaxOpacity * (1 - ratio));
  };

  const setProgress = (delta: number, axis: GestureSource) => {
    if (axis === DIRECTIONS.VERTICAL) {
      setTranslateY(delta);
      return;
    }

    const sheetHeight = getSheetHeight();
    const screenWidth = getScreenWidth();
    const progressY = Math.max(
      0,
      Math.min(sheetHeight, (delta / screenWidth) * sheetHeight)
    );
    setTranslateY(progressY);
  };

  const animateTo = (targetY: number, onDone?: () => void) => {
    const sheet = sheetRef.current;
    if (!sheet) {
      return;
    }

    applyStyle(sheet, 'transform 0.3s ease', `translateY(${targetY}px)`);

    const overlay = overlayRef.current;
    if (overlay) {
      const height = getSheetHeight();
      const ratio = Math.min(targetY / height, 1);
      overlay.style.setProperty('transition', 'background 0.3s ease');
      setOverlayOpacity(overlay, overlayMaxOpacity * (1 - ratio));
    }

    if (onDone) {
      const handler = () => {
        sheet.removeEventListener('transitionend', handler);
        onDone();
      };
      sheet.addEventListener('transitionend', handler);
    }
  };

  const reset = () => {
    gestureSourceRef.current = null;
    lockedAxisRef.current = NONE;
    deltaRef.current = 0;
  };

  const shouldClose = (delta: number, dimension: number): boolean => {
    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    const velocity = elapsed > 0 ? delta / elapsed : 0;
    const ratio = delta / dimension;
    return ratio > closeThreshold || velocity > velocityThreshold;
  };

  const finishGesture = () => {
    const axis = lockedAxisRef.current;
    const delta = deltaRef.current;

    reset();

    if (axis !== DIRECTIONS.VERTICAL && axis !== DIRECTIONS.HORIZONTAL) {
      return;
    }

    const dimension =
      axis === DIRECTIONS.VERTICAL ? getSheetHeight() : getScreenWidth();

    if (shouldClose(delta, dimension)) {
      animateTo(getSheetHeight(), onCloseRef.current);
    } else {
      animateTo(0);
    }
  };

  const cancelGesture = () => {
    const axis = lockedAxisRef.current;

    reset();

    if (axis !== DIRECTIONS.VERTICAL && axis !== DIRECTIONS.HORIZONTAL) {
      return;
    }

    animateTo(0);
  };

  const startGesture = (
    touch: { clientX: number; clientY: number },
    source: GestureSource
  ): boolean => {
    if (gestureSourceRef.current) {
      return false;
    }

    originXRef.current = touch.clientX;
    originYRef.current = touch.clientY;
    deltaRef.current = 0;
    startTimeRef.current = Date.now();
    gestureSourceRef.current = source;
    lockedAxisRef.current = NONE;
    overlayRef.current?.style.removeProperty('transition');

    return true;
  };

  const isContentScrolled = (): boolean =>
    (contentRef.current?.scrollTop ?? 0) > 0;

  const onDragTouchStart = (event: React.TouchEvent) => {
    startGesture(event.touches[0], DIRECTIONS.VERTICAL);
  };

  const onDragTouchMove = (event: React.TouchEvent) => {
    if (gestureSourceRef.current !== DIRECTIONS.VERTICAL) {
      return;
    }

    const touch = event.touches[0];

    if (lockedAxisRef.current === NONE) {
      const absX = Math.abs(touch.clientX - originXRef.current);
      const absY = Math.abs(touch.clientY - originYRef.current);
      const axis = resolveAxis(absX, absY, DIRECTIONS.VERTICAL);

      if (axis === NONE) {
        return;
      }

      if (axis !== DIRECTIONS.VERTICAL || isContentScrolled()) {
        reset();
        return;
      }

      lockedAxisRef.current = DIRECTIONS.VERTICAL;
    }

    const deltaY = touch.clientY - originYRef.current;

    if (deltaY > 0) {
      deltaRef.current = deltaY;
      setProgress(deltaY, DIRECTIONS.VERTICAL);
    }
  };

  const onDragTouchEnd = () => {
    if (gestureSourceRef.current !== DIRECTIONS.VERTICAL) {
      return;
    }
    finishGesture();
  };

  const onDragTouchCancel = () => {
    if (gestureSourceRef.current !== DIRECTIONS.VERTICAL) {
      return;
    }
    cancelGesture();
  };

  useEffect(() => {
    const element = overlayRef.current;
    if (!element) {
      return () => {};
    }

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!sheetRef.current) {
        return;
      }
      if (touch.clientX > edgeWidthRef.current) {
        return;
      }
      startGesture(touch, DIRECTIONS.HORIZONTAL);
    };

    const onTouchMove = (event: TouchEvent) => {
      if (gestureSourceRef.current !== DIRECTIONS.HORIZONTAL) {
        return;
      }

      const touch = event.touches[0];

      if (lockedAxisRef.current === NONE) {
        const absX = Math.abs(touch.clientX - originXRef.current);
        const absY = Math.abs(touch.clientY - originYRef.current);
        const axis = resolveAxis(absX, absY, DIRECTIONS.HORIZONTAL);

        if (axis === NONE) {
          return;
        }

        if (axis !== DIRECTIONS.HORIZONTAL) {
          reset();
          return;
        }

        lockedAxisRef.current = DIRECTIONS.HORIZONTAL;
      }

      event.preventDefault();

      const dx = touch.clientX - originXRef.current;

      if (dx > 0) {
        deltaRef.current = dx;
        setProgress(dx, DIRECTIONS.HORIZONTAL);
      }
    };

    const onTouchEnd = () => {
      if (gestureSourceRef.current !== DIRECTIONS.HORIZONTAL) {
        return;
      }
      finishGesture();
    };

    const onTouchCancel = () => {
      if (gestureSourceRef.current !== DIRECTIONS.HORIZONTAL) {
        return;
      }
      cancelGesture();
    };

    element.addEventListener('touchstart', onTouchStart, { passive: true });
    element.addEventListener('touchmove', onTouchMove, { passive: false });
    element.addEventListener('touchend', onTouchEnd);
    element.addEventListener('touchcancel', onTouchCancel);

    return () => {
      element.removeEventListener('touchstart', onTouchStart);
      element.removeEventListener('touchmove', onTouchMove);
      element.removeEventListener('touchend', onTouchEnd);
      element.removeEventListener('touchcancel', onTouchCancel);
    };
  }, []);

  return {
    sheetRef,
    overlayRef,
    contentRef,
    dragHandleProps: {
      onTouchStart: onDragTouchStart,
      onTouchMove: onDragTouchMove,
      onTouchEnd: onDragTouchEnd,
      onTouchCancel: onDragTouchCancel,
      style: { touchAction: 'none' as const }
    }
  };
};
