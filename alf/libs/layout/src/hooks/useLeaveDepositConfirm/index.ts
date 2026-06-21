import { useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { getIsExternalUrl } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';

type UseLeaveDepositConfirmProps = {
  setIsBackClicked: (value: boolean) => void;
  setIsMenuClicked: (value: boolean) => void;
  setIsShowPopup: (value: boolean) => void;
  setRedirectUrl: (url: string | null) => void;
};

export const useLeaveDepositConfirm = ({
  setIsBackClicked,
  setIsMenuClicked,
  setIsShowPopup,
  setRedirectUrl
}: UseLeaveDepositConfirmProps) => {
  const { deposit } = useGeneralRoutes();
  const { pathname, search } = useLocation();
  const isDepositPage = useMemo(
    () => pathname === `${deposit}/` && isEmpty(search),
    [pathname, deposit, search]
  );

  const handleGlobalClick = (e: MouseEvent) => {
    const { target } = e;

    if (!(target instanceof Element)) {
      return;
    }

    const isMenuClick = target.closest(
      '[data-role="bottom-navigation-menu-item-menu"]'
    );
    const isBackButtonClick = target.closest(
      '[data-role="page-header-back-button"]'
    );
    const link =
      target.closest('a') ||
      target.closest('[data-role="bottom-navigation-menu-item"]');

    if (
      (link && !getIsExternalUrl(link.href)) ||
      isMenuClick ||
      isBackButtonClick
    ) {
      e.preventDefault();
      e.stopPropagation();

      if (isEmpty(search)) {
        setIsShowPopup(true);
      }

      if (isMenuClick) {
        setIsMenuClicked(true);
      } else if (isBackButtonClick) {
        setIsBackClicked(true);
      } else {
        setRedirectUrl(link?.pathname || link?.dataset?.action || null);
      }
    }
  };

  useEffect(() => {
    if (isDepositPage) {
      document.addEventListener('click', handleGlobalClick, true);
    }

    return () => {
      if (isDepositPage) {
        document.removeEventListener('click', handleGlobalClick, true);
        setRedirectUrl(null);
        setIsMenuClicked(false);
        setIsBackClicked(false);
      }
    };
  }, [isDepositPage]);
};
