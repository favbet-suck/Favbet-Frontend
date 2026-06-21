import { useEffect, useMemo, useState } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { usePreventScroll } from '@namespace/games';
import {
  getSessionStorageValue,
  POPUP_TYPES,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useAddSearchParams, useHistory } from '@namespace/router';
import { useLeaveDepositConfirm } from './hooks';

import styles from './index.module.css';

export const LeaveDepositConfirmPopup = () => {
  const { leaveDepositPopup = {} } = useOtherSettings();
  const { sections } = leaveDepositPopup;
  const { t } = useI18n();
  const { push, goBack } = useHistory();
  const { pathname } = useLocation();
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

  return (
    <>
      {isShowPopup && (
        <Overlay classNames={{ wrapperClass: styles.overlay }}>
          <Box direction="column" gap="ms" className={styles.container}>
            <Image name="general/credit-card" className={styles.image} />

            <Box direction="column" gap="s">
              <AText align="center" size="xl" breed="BU" color="po_txt_color_1">
                {t('web.deposit.intentdepositpopup.header')}
              </AText>
              <AText align="center" size="l" breed="R" color="po_txt_color_1">
                {t('web.deposit.intentdepositpopup.subheader')}
              </AText>
            </Box>

            <Box direction="column" gap="s">
              {sections.map((section) => (
                <Box key={section.title} gap="s" align="start">
                  <Image name="general/success2" />

                  <AText size="l" breed="R" color="po_txt_color_1">
                    {t(section.title)}
                  </AText>
                </Box>
              ))}
            </Box>

            <Box className={styles.buttonsWrapper} direction="row">
              <Button
                onClick={handleCloseClick}
                className={styles.btn}
                intent="primary"
                actionType="color1"
                size="l"
              >
                {t('web.deposit.intentdepositpopup.closebutton')}
              </Button>
              <Button
                onClick={handleDepositClick}
                className={styles.btn}
                intent="primary"
                actionType="color4"
                size="l"
              >
                {t('web.deposit.intentdepositpopup.depositbutton')}
              </Button>
            </Box>
          </Box>
        </Overlay>
      )}
    </>
  );
};
