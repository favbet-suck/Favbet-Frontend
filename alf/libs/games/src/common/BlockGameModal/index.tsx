import { useRef } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, Overlay, useOnOnlyClickOutside } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useGetGameURL } from '../../hooks/useGetGameURL';
import { useNavigateToGameLaunch } from '../../hooks/useNavigateToGameLaunch';
import { usePreventScroll } from '../../hooks/usePreventScroll';
import { BlockGamePlayModalProps } from '../../types';

import styles from './index.module.css';

export const BlockGamePlayModal = ({
  modalContent,
  game,
  serviceURL,
  closeModal,
  isGameOpenedFromLauncher,
  backTo
}: BlockGamePlayModalProps) => {
  const { iconName, message, button, showPlayDemoButton } = modalContent;
  const { hasDemoSupport, provider: gameProvider, gameCode } = game;
  const { t } = useI18n();
  const containerRef = useRef(null);
  const getGameURL = useGetGameURL();

  const navigateToGameLaunch = useNavigateToGameLaunch();

  const launchGameDemo = () => {
    const launchURL = getGameURL({
      gameCode,
      gameProvider,
      playMode: 'demo',
      serviceURL,
      type: 'launch',
      backTo
    });

    navigateToGameLaunch(launchURL, {
      isReplace: isGameOpenedFromLauncher
    });
    closeModal();
  };

  useOnOnlyClickOutside((e) => {
    e.preventDefault();
    e.stopPropagation();
    closeModal();
  }, containerRef);

  usePreventScroll(true);

  return (
    <Overlay classNames={{ wrapperClass: styles.overlay }}>
      <Box
        className={styles.modalWrapper}
        data-role="verification-modal-wrapper"
      >
        <Box
          data-role="verification-modal"
          direction="column"
          justify="start"
          className={styles.modal}
          ref={containerRef}
        >
          <Box
            className={styles.modalHeader}
            data-role="verification-modal-header"
          >
            <Icon
              size="s"
              color="btn_close_dark_color"
              name="icons/general/action/close"
              data-role="verification-modal-close"
              className={styles.closeButton}
              onClick={closeModal}
            />
          </Box>
          <Box className={styles.modalBody} data-role="verification-modal-body">
            <Image
              name={iconName}
              className={styles.image}
              alt=""
              data-role="game-verification-image"
            />
            <AText
              className={clsx([styles.text])}
              breed="BU"
              align="center"
              data-role="game-verification-text"
              transform="initial"
              size="l"
              color="txt_color_3"
            >
              {t(message)}
            </AText>
            <Box
              direction="column"
              gap="s"
              className={styles.buttonsWrapper}
              data-role="game-verification-buttons-wrapper"
            >
              {button.text && (
                <Button
                  onClick={button.onClick}
                  data-role="game-verification-button-link"
                  size="l"
                >
                  {t(button.text)}
                </Button>
              )}
              {showPlayDemoButton && hasDemoSupport && (
                <Button
                  intent="primary"
                  actionType="color2"
                  data-role="game-verification-play-demo-button"
                  onClick={launchGameDemo}
                  size="l"
                >
                  <AText breed="BU" size="m">
                    {t('casino.unavailablegame.play.in.demo.button')}
                  </AText>
                </Button>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};
