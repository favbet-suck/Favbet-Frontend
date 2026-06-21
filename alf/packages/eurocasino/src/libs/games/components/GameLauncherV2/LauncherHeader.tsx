import { useContext } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import {
  COMPONENTS_TYPES,
  PageComponentsContext,
  useOtherSettings
} from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  REAL_MODE,
  useGetGameGoBack,
  useGetGameURL,
  useNavigateToGameLaunch,
  useProvider
} from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';
import { FavoriteButton } from '../GameItem/FavoriteButton';
import { WageringProgress } from './WageringProgress';

import styles from './index.module.css';

type LauncherHeaderProps = {
  casinoType: CasinoTypeUnion;
  game: INormalizedGame;
  lobbyPageUrl: string;
  isDemoMode: boolean;
  isGuest: boolean;
};

export const LauncherHeader = ({
  casinoType,
  game,
  lobbyPageUrl,
  isDemoMode,
  isGuest
}: LauncherHeaderProps) => {
  const { gameCode, provider, providerId } = game;
  const { serviceId: providerServiceId } = useProvider(providerId);
  const goBack = useGetGameGoBack(lobbyPageUrl, providerServiceId);
  const { backTo = '' } = useSearchParams();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const { t } = useI18n();
  const { isLandscape } = useDeviceStore();
  const {
    isShowWagerPercentInGameHeader = false,
    quickDepositNotificationOnGamePageConfig = {}
  } = useOtherSettings();
  const { isShowQuickDepositNotification = false } =
    quickDepositNotificationOnGamePageConfig;
  // @ts-expect-error TODO: error should be gone after CMS moved to ts ?
  const { [COMPONENTS_TYPES.DEPOSIT_BUTTON]: DepositButton } = useContext(
    PageComponentsContext
  );

  const handleRealPlayClick = () => {
    navigateToGameLaunch(
      getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: REAL_MODE,
        serviceURL: lobbyPageUrl,
        type: 'launch',
        backTo
      }),
      { isReplace: true }
    );
  };

  return (
    <Box className={styles.headerWrapper}>
      <Box gap="s" className={styles.headerItemsSection}>
        <Button
          size="s"
          intent="quaternary"
          className={styles.backButton}
          iconOnly={true}
          onClick={goBack}
          customIconSize="l"
          iconLeft={<Icon color="txt_color_2" name="icons/general/nav/left" />}
        />
        <FavoriteButton
          iconSize="l"
          game={game}
          casinoType={casinoType}
          serviceURL={lobbyPageUrl}
          redirectToPlay={true}
        />
      </Box>
      <Box>
        {!isDemoMode && !isLandscape && isShowWagerPercentInGameHeader && (
          <WageringProgress />
        )}

        <Box className={styles.headerItemsSection} gap="s">
          {isDemoMode && (
            <Box>
              <Button
                onClick={handleRealPlayClick}
                className={styles.playButton}
                actionType="color1"
                size="l"
                intent="primary"
                customIconSize="s"
                iconRight={
                  <Icon
                    color="btn_primary_txt_color_1"
                    name="icons/general/play_fill"
                  />
                }
                iconOnly={isLandscape}
              >
                <AText breed="BU" size="s">
                  {t('games.playForReal')}
                </AText>
              </Button>
            </Box>
          )}
          {!isGuest && (
            <Box>
              <DepositButton
                isIconOnly={isLandscape}
                isQuickDepositMode={isShowQuickDepositNotification}
                classNames={{
                  depositButton: styles.depositButton
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
