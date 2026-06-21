import {
  type ReactElement,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { createPortal } from 'react-dom';
import { isEmpty } from 'lodash-es';
import { AText, Box, Overlay } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import {
  getSessionStorageValue,
  POPUP_TYPES,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useAddSearchParams, useHistory } from '@namespace/router';
import { useLeaveDepositConfirm } from '../../hooks/useLeaveDepositConfirm';
import { PopupContent } from './components/PopupContent';
import { PopupFooter } from './components/PopupFooter';

import styles from './index.module.css';

type PopupSection = Record<string, unknown>;

type LeaveDepositConfirmPopupDefaultProps = {
  sections?: PopupSection[];
};

export const LeaveDepositConfirmPopup = ({
  sections = []
}: LeaveDepositConfirmPopupDefaultProps): ReactElement | null => {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const { push, goBack } = useHistory();
  const addSearchParams = useAddSearchParams();

  const [isShowPopup, setIsShowPopup] = useState<boolean>(false);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const [isMenuClicked, setIsMenuClicked] = useState<boolean>(false);
  const [isBackClicked, setIsBackClicked] = useState<boolean>(false);

  const prevPathname = useMemo(
    () =>
      String(getSessionStorageValue(SESSION_STORAGE_KEYS.PREV_PATHNAME, '')),
    [pathname]
  );

  const formPopup = useRef<HTMLDivElement | null>(null);

  useFixScroll(
    'leave-deposit-confirm-popup',
    formPopup as RefObject<HTMLElement | null>,
    true
  );

  useLeaveDepositConfirm({
    setIsBackClicked,
    setIsMenuClicked,
    setIsShowPopup,
    setRedirectUrl
  });

  const handleDepositClick = (): void => {
    setIsShowPopup(false);
    setRedirectUrl(null);
  };

  const handleCloseClick = (): void => {
    setIsShowPopup(false);

    if (redirectUrl) {
      push(redirectUrl);
      setRedirectUrl(null);
    }

    if (isMenuClicked) {
      addSearchParams({ popup: POPUP_TYPES.PROFILE_MENU }, null, false);
    }

    if (isBackClicked) {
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

  if (!isShowPopup) {
    return null;
  }

  return (
    <>
      {createPortal(
        <Overlay classNames={{ wrapperClass: styles.overlay }}>
          <Box
            align="center"
            justify="between"
            direction="column"
            ref={formPopup}
            className={styles.container}
            data-role="leave-deposit-confirm"
          >
            <AText
              align="center"
              breed="BU"
              color="txt_color_3"
              size="l"
              className={styles.title}
            >
              {t('web.deposit.ftd.popup.title')}
            </AText>
            {!isEmpty(sections) && <PopupContent sections={sections} />}
            <PopupFooter
              onClose={handleCloseClick}
              onDeposit={handleDepositClick}
            />
          </Box>
        </Overlay>,
        document.body
      )}
    </>
  );
};
