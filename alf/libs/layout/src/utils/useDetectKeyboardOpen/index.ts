import { useEffect, useState } from 'react';

const useDetectKeyboardOpen = (
  minKeyboardHeight: number = 390,
  defaultValue: boolean = false
): boolean => {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(defaultValue);

  useEffect(() => {
    let inputFocused = false;

    const updateState = () => {
      const visualHeight = window.visualViewport?.height ?? window.innerHeight;
      const heightDiff = window.screen.height - visualHeight;
      const newState = inputFocused && heightDiff > minKeyboardHeight;

      setIsKeyboardOpen((prev) => (prev !== newState ? newState : prev));
    };

    const onFocusIn = (e: FocusEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        inputFocused = true;
        updateState();
      }
    };

    const onFocusOut = (e: FocusEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        inputFocused = false;
        updateState();
      }
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    window.visualViewport?.addEventListener('resize', updateState);

    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      window.visualViewport?.removeEventListener('resize', updateState);
    };
  }, [minKeyboardHeight]);

  return isKeyboardOpen;
};

export default useDetectKeyboardOpen;
