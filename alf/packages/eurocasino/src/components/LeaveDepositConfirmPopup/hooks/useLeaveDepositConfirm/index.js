import { useEffect, useMemo } from 'react';
import { matchPath } from 'react-router';
import { isEmpty } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  getIsExternalUrl,
  getSessionStorageValue,
  removeLangFromPathname,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';

export const useLeaveDepositConfirm = ({
  setIsBackButtonClicked,
  setIsMenuClicked,
  setIsShowPopup,
  setRedirectUrl
}) => {
  const { deposit } = useGeneralRoutes();
  const { pathname, search } = useLocation();
  const { leaveDepositPopup } = useOtherSettings();
  const excludedPages = leaveDepositPopup?.excludedPages || []; // pages that you can go to from a deposit without a pop-up

  const isMobilePopupMenuSearch = search === '?popup=mobile-popup-menu';

  const isDepositPage = useMemo(
    () =>
      pathname === `${deposit}/` &&
      (isEmpty(search) || isMobilePopupMenuSearch),
    [pathname, deposit, search, isMobilePopupMenuSearch]
  );

  useEffect(() => {
    socketSubscribe({
      name: 'deposit_events',
      types: ['deposit'],
      callback: (data) => {
        if (data?.type === 'deposit' && data?.action === 'update') {
          setSessionStorageValue(
            SESSION_STORAGE_KEYS.DEPOSIT_LEAVE_POPUP_FOR_SESSION_SHOWN,
            true
          );
        }
      }
    });

    return () => {
      socketUnsubscribe({
        name: 'deposit_events'
      });
    };
  }, []);

  const handleGlobalClick = (e) => {
    let link;
    let isMenuClick;
    let isBackButtonClick;

    if (e.target?.closest) {
      isMenuClick = e.target?.closest(
        '[data-role="bottom-navigation-menu-item-menu"]'
      );
      isBackButtonClick = e.target?.closest(
        '[data-role="page-header-back-button"]'
      );
      link =
        e.target?.closest('a') ||
        e.target?.closest(
          '[data-role="bottom-navigation-menu-item"]:not([data-action="mobile-popup-menu"])' // (:not) exclude mobile-popup-menu button to allow menu opening without showing leave popup
        ) ||
        e.target?.closest('[data-role="mobile-popup-menu-item"]');
    }

    const targetPath = link?.pathname || link?.dataset?.action;

    const isPopupAllowedForTargetUrl =
      !targetPath ||
      !excludedPages.some((path) =>
        matchPath({ path, end: false }, removeLangFromPathname(targetPath))
      );

    const isLeavePopupForSessionDone = getSessionStorageValue(
      SESSION_STORAGE_KEYS.DEPOSIT_LEAVE_POPUP_FOR_SESSION_SHOWN,
      false
    );

    const shouldShowPopup =
      isPopupAllowedForTargetUrl && !isLeavePopupForSessionDone;

    if (
      ((link && !getIsExternalUrl(link.href)) ||
        isMenuClick ||
        isBackButtonClick) &&
      shouldShowPopup
    ) {
      e.preventDefault();
      e.stopPropagation();

      logAction(LOG_ACTIONS.INTENT_DEPOSITPOPUP_SHOW);
      setSessionStorageValue(
        SESSION_STORAGE_KEYS.DEPOSIT_LEAVE_POPUP_FOR_SESSION_SHOWN,
        true
      );

      if (isEmpty(search) || isMobilePopupMenuSearch) {
        setIsShowPopup(true);
      }

      if (isMenuClick) {
        setIsMenuClicked(true);
      } else if (isBackButtonClick) {
        setIsBackButtonClicked(true);
      } else {
        setRedirectUrl(link.pathname || link.dataset.action);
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
        setIsBackButtonClicked(false);
      }
    };
  }, [isDepositPage]);
};
