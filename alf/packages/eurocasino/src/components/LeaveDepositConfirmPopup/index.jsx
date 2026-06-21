import { useEffect, useMemo, useState } from 'react';
import { Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { usePreventScroll } from '@namespace/games';
import {
  getSessionStorageValue,
  POPUP_TYPES,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useAddSearchParams, useHistory } from '@namespace/router';
import { useIsNewUserWithoutDeposit, useLeaveDepositConfirm } from './hooks';
import { BonusInfoPopup, DefaultPopup } from './PopupsType';

import styles from './index.module.css';

export const LeaveDepositConfirmPopup = () => {
  const { push, goBack } = useHistory();
  const { pathname } = useLocation();
  const isNewUserWithoutDeposit = useIsNewUserWithoutDeposit();
  const { leaveDepositPopup } = useOtherSettings();
  const addSearchParams = useAddSearchParams();
  const [isShowPopup, setIsShowPopup] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState(null);
  const [isMenuClicked, setIsMenuClicked] = useState(false);
  const [isBackButtonClicked, setIsBackButtonClicked] = useState(false);
  const prevPathname = useMemo(
    () => getSessionStorageValue(SESSION_STORAGE_KEYS.PREV_PATHNAME, ''),
    [pathname]
  );

  usePreventScroll(isShowPopup);

  useLeaveDepositConfirm({
    setIsBackButtonClicked,
    setIsMenuClicked,
    setIsShowPopup,
    setRedirectUrl
  });

  const handleDepositClick = () => {
    logAction(LOG_ACTIONS.INTENT_DEPOSITPOPUP_DEPOSIT_CLICK);

    setIsShowPopup(false);
    setRedirectUrl(null);
  };

  const handleCloseClick = () => {
    logAction(LOG_ACTIONS.INTENT_DEPOSITPOPUP_CLOSE_CLICK);

    setIsShowPopup(false);
    if (redirectUrl) {
      push(redirectUrl);
      setRedirectUrl(null);
    }
    if (isMenuClicked) {
      addSearchParams({ popup: POPUP_TYPES.PROFILE_MENU }, null, false);
    }
    if (isBackButtonClicked) {
      if (!window.history.state) {
        push(prevPathname);
      } else {
        goBack();
      }
    }
  };

  useEffect(() => {
    if (!isShowPopup) {
      setRedirectUrl(null);
    }
  }, [isShowPopup]);

  const PopupComponent = isNewUserWithoutDeposit
    ? BonusInfoPopup
    : DefaultPopup;

  if (!isShowPopup) {
    return null;
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <PopupComponent
        leaveDepositPopup={leaveDepositPopup}
        handleCloseClick={handleCloseClick}
        handleDepositClick={handleDepositClick}
      />
    </Overlay>
  );
};
