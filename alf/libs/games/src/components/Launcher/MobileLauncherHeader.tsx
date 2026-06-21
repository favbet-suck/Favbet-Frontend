import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import RegisterButton from '@namespace/auth/src/common/RegisterButton';
import { useOtherSettings } from '@namespace/cms/src';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';
import FavoriteButton from '../../common/FavoriteButton';
import RecommendedModal from '../../common/Modals/Recommended';
import { useRecommendedModal } from '../../common/Modals/Recommended/useRecommendedModal';
import { useGetGameGoBack } from '../../hooks';
import { useProvider } from '../../store';
import type { CasinoTypeUnion, INormalizedGame } from '../../types';
import { LauncherHeaderUserBalance } from './LauncherHeaderUserBalance';
import LoginButton from './LoginButton';
import { WageringProgress } from './WageringProgress';

import styles from './index.module.css';

type MobileLauncherHeaderProps = {
  casinoType: CasinoTypeUnion;
  game: INormalizedGame;
  lobbyPageUrl: string;
  isDemoMode: boolean;
  isGuest: boolean;
  onRealPlayClick?: () => void;
  feedName: string;
  isUnavailableToPlay: boolean;
};

export const MobileLauncherHeader = ({
  casinoType,
  game,
  lobbyPageUrl,
  isDemoMode,
  isGuest,
  onRealPlayClick = () => {},
  feedName,
  isUnavailableToPlay
}: MobileLauncherHeaderProps) => {
  const { providerId } = game;
  const {
    isShowWagerPercentInGameHeader = true,
    showRecommendedModal: cmsAllowsRecommendedModal = false
  } = useOtherSettings();
  const { isDarkModeEnabled } = useColorScheme();
  const { serviceId: providerServiceId } = useProvider(providerId);
  const goBack = useGetGameGoBack(lobbyPageUrl, providerServiceId);
  const { t } = useI18n();

  const {
    show,
    isOpen,
    handleModalClose,
    handleDontShowAgain,
    onCloseNoRedirect,
    resolverRef
  } = useRecommendedModal();

  const handleBackClick = async () => {
    if (cmsAllowsRecommendedModal && !isGuest) {
      await show();
    }
    goBack();
  };

  return (
    <>
      <Box
        className={styles.headerWrapper}
        justify="between"
        align="center"
        data-role="mobile-launcher-header-wrapper"
      >
        <Box
          align="center"
          flex="1"
          data-role="mobile-launcher-header-container"
        >
          <Box
            padding="s xs s s"
            onClick={handleBackClick}
            data-role="go-back-icon-container"
          >
            <Icon
              size="l"
              color="line_header_txt"
              name="icons/general/nav/back"
              data-role="go-back-icon-container"
            />
          </Box>

          {isGuest || isUnavailableToPlay ? (
            <Box
              padding="xs"
              className={styles.gameNameWrapper}
              data-role="game-name-wrapper"
            >
              <AText
                breed="RU"
                size="m"
                color="header_txt_1"
                className={styles.gameName}
                data-role="game-name"
              >
                {game?.name}
              </AText>
            </Box>
          ) : (
            <>
              {isDemoMode ? (
                <Box
                  margin="xs"
                  className={styles.playBtnWrapper}
                  data-role="play-button-wrapper"
                >
                  <Box
                    className={clsx(
                      styles.playBtnAnimation,
                      isDarkModeEnabled && styles.playBtnAnimationDark
                    )}
                  />
                  <Button
                    onClick={onRealPlayClick}
                    actionType="color1"
                    intent="primary"
                    size="s"
                    fullWidth={true}
                    className={styles.playBtn}
                    data-role="play-button"
                  >
                    <AText breed="B" size="m" data-role="play-button-text">
                      {t('web.game_header.button.play')}
                    </AText>
                  </Button>
                </Box>
              ) : (
                <>
                  <FavoriteButton
                    iconSize="l"
                    game={game}
                    casinoType={casinoType}
                    serviceURL={lobbyPageUrl}
                    redirectToPlay={true}
                    className={styles.favoriteButton}
                    colorInactive="line_color_6"
                  />
                  <Box
                    padding="xs"
                    className={styles.gameNameWrapper}
                    data-role="game-name-wrapper"
                  >
                    <AText
                      breed="RU"
                      size="m"
                      color="header_txt_1"
                      className={styles.gameName}
                      data-role="game-name"
                    >
                      {game?.name}
                    </AText>
                  </Box>
                </>
              )}
            </>
          )}
        </Box>

        <Box align="center" margin="s" data-role="user-info-wrapper">
          {isGuest ? (
            <>
              <LoginButton actionType="color3" intent="secondary" />
              <RegisterButton className={styles.registerButton} />
            </>
          ) : (
            <Box gap="s">
              {!isDemoMode && isShowWagerPercentInGameHeader && (
                <WageringProgress />
              )}
              <LauncherHeaderUserBalance />
            </Box>
          )}
        </Box>
      </Box>

      {cmsAllowsRecommendedModal && isOpen && (
        <RecommendedModal
          resolverRef={resolverRef}
          feedName={feedName}
          game={game}
          casinoType={casinoType}
          onClose={handleModalClose}
          onCloseNoRedirect={onCloseNoRedirect}
          onDontShowButtonClick={handleDontShowAgain}
        />
      )}
    </>
  );
};
