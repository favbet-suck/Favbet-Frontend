import { RefObject, useEffect } from 'react';

type ClickOutsideHandler = (event: MouseEvent | TouchEvent) => void;

interface UseOnClickOutsideOptions {
  capture?: boolean;
  passive?: boolean;
  once?: boolean;
}

export const useOnOnlyClickOutside = (
  handler: ClickOutsideHandler | null,
  mainRef: RefObject<HTMLElement | null> | null,
  options?: UseOnClickOutsideOptions | RefObject<HTMLElement | null>,
  ...secondaryRefs: Array<RefObject<HTMLElement | null>>
): void => {
  useEffect(() => {
    if (!handler || !mainRef) {
      return;
    }

    let eventOptions: UseOnClickOutsideOptions | undefined;
    let refs = secondaryRefs;

    if (options) {
      if ('current' in options) {
        refs = [options, ...secondaryRefs];
      } else {
        eventOptions = options;
      }
    }

    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      if (
        !mainRef?.current ||
        mainRef.current?.contains(target) ||
        refs.some((ref) => ref.current?.contains(target))
      ) {
        return;
      }

      handler(event);
    };

    // Delay listener setup to avoid triggering on the same click event that opened the modal.
    // Without this, the initial click that opens the modal can be interpreted as an outside click,
    // especially on mobile where event timing differs slightly. This avoids race conditions reliably.
    setTimeout(() => {
      document.addEventListener('click', listener, eventOptions);
    }, 0);

    // eslint-disable-next-line consistent-return
    return () => {
      document.removeEventListener('click', listener);
    };
  }, [handler, mainRef, options, ...secondaryRefs]);
};
