import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, Overlay, useOnOnlyClickOutside } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { Close } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

type DemoToRealPlayProps = {
  isGuest: boolean;
  deposit: number;
  onRealPlayClick: () => void;
};

const DemoToRealPlay = ({
  isGuest,
  deposit,
  onRealPlayClick
}: DemoToRealPlayProps) => {
  const { t } = useI18n();
  const { isDarkModeEnabled } = useColorScheme();
  const [showModal, setShowModal] = useState(false);
  const { demoToRealPlayPopupCountdownMs = 30000 } = useOtherSettings();
  const modalWrapperRef = useRef(null);
  const { push } = useHistory();
  const { wallets, login, register } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();

  const handleClose = () => {
    setShowModal(false);
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_DEMO_TO_REAL_MODE_POPUP,
      attributes: {
        action: 'close',
        userStatus: isGuest ? 'guest' : 'authorized'
      }
    });
  };

  const handleDeposit = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_DEMO_TO_REAL_MODE_POPUP,
      attributes: {
        action: 'deposit',
        userStatus: 'authorized'
      }
    });
    push(wallets);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShowModal(true);
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_DEMO_TO_REAL_MODE_POPUP,
        attributes: {
          action: 'show',
          userStatus: isGuest ? 'guest' : 'authorized'
        }
      });
    }, demoToRealPlayPopupCountdownMs);

    return () => clearTimeout(timeoutId);
  }, [demoToRealPlayPopupCountdownMs, logAmplitude, isGuest]);

  const depositTreshold = 1;

  const getUserPopupType = () => {
    if (isGuest) {
      return 'guest';
    }
    if (deposit <= depositTreshold) {
      return 'lowDeposit';
    }
    if (deposit > depositTreshold) {
      return 'highDeposit';
    }
    return null;
  };

  const userPopupType = getUserPopupType();

  const config = {
    guest: {
      title: t('web.games.demo.unauthorized.title'),
      body: t('web.games.demo.unauthorized.body'),
      actions: (
        <>
          <Button
            size="l"
            intent="secondary"
            actionType="color3"
            data-role="demo-to-real-play-login-button"
            onClick={() => {
              push(login);
              logAmplitude({
                actionName: LOG_ACTIONS.CASINO_DEMO_TO_REAL_MODE_POPUP,
                attributes: {
                  action: 'login',
                  userStatus: 'guest'
                }
              });
            }}
          >
            {t('login.header')}
          </Button>
          <Button
            size="l"
            actionType="color1"
            data-role="demo-to-real-play-register-button"
            onClick={() => {
              push(register);
              logAmplitude({
                actionName: LOG_ACTIONS.CASINO_DEMO_TO_REAL_MODE_POPUP,
                attributes: {
                  action: 'register',
                  userStatus: 'guest'
                }
              });
            }}
          >
            {t('register.header')}
          </Button>
        </>
      )
    },
    lowDeposit: {
      title: t('web.games.demo.deposit.title'),
      body: t('web.games.demo.deposit.body'),
      actions: (
        <Button
          onClick={handleDeposit}
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          className={styles.playBtn}
          data-role="play-button"
        >
          <AText breed="B" size="m" data-role="play-button-text">
            {t('web.deposit.ftd.popup.btn.deposit')}
          </AText>
        </Button>
      )
    },
    highDeposit: {
      title: t('web.games.demo.realmode.title'),
      body: t('web.games.demo.realmode.body'),
      actions: (
        <Button
          onClick={() => {
            logAmplitude({
              actionName: LOG_ACTIONS.CASINO_DEMO_TO_REAL_MODE_POPUP,
              attributes: {
                action: 'play_real',
                userStatus: 'authorized'
              }
            });
            onRealPlayClick();
          }}
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          className={styles.playBtn}
          data-role="play-button"
        >
          <AText breed="B" size="m" data-role="play-button-text">
            {t('web.game_header.button.play')}
          </AText>
        </Button>
      )
    }
  };

  useOnOnlyClickOutside(
    (e) => {
      e.stopPropagation();
      handleClose();
    },
    modalWrapperRef,
    { capture: true }
  );

  if (!showModal || !userPopupType) {
    return null;
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box
        data-role="demo-to-real-modal"
        direction="column"
        justify="start"
        className={clsx([
          styles.modalWrapper,
          isDarkModeEnabled && styles.modalWrapperBgDark
        ])}
        ref={modalWrapperRef}
      >
        <Box padding="l m" gap="m" direction="column">
          <Close className={styles.closeButton} onClose={handleClose} />
          <Box align="center" justify="center" padding="0 ms">
            <AText
              size="2xl"
              breed="RU"
              color="po_txt_color_1"
              className={styles.title}
              align="center"
              typeface="fbDisplay"
            >
              {config[userPopupType].title}
            </AText>
          </Box>
          <Box align="center" justify="center">
            <AText
              size="xl"
              color="po_txt_color_1"
              className={styles.title}
              align="center"
            >
              {config[userPopupType].body}
            </AText>
          </Box>
          <Box gap="m" justify="between" className={styles.actionButtons}>
            {config[userPopupType].actions}
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};

export default DemoToRealPlay;
