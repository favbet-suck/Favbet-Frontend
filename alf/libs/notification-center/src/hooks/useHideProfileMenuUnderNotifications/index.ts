import { useEffect } from 'react';

export const useHideProfileMenuUnderNotifications = (
  isShowPopup: boolean
): void => {
  useEffect(() => {
    if (!isShowPopup) {
      return;
    }

    const fullScreenPopup = document.querySelector<HTMLElement>(
      '[data-name="full-screen-popup"]'
    );

    if (!fullScreenPopup) {
      return;
    }

    fullScreenPopup.style.zIndex = '20';

    // eslint-disable-next-line consistent-return
    return () => {
      fullScreenPopup.style.zIndex = '';
    };
  }, [isShowPopup]);
};
