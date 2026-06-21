import { useContext, useEffect } from 'react';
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
import { useGetLimits } from '@namespace/responsible-gambling';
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

  const { fetchLimits } = useGetLimits();
  useEffect(() => {
    if (isShowQuickDepositNotification) {
      fetchLimits();
    }
  }, [fetchLimits, isShowQuickDepositNotification]);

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
      <Box className={styles.headerItemsSection}>
        <Box padding="s" onClick={goBack}>
          <Icon size="l" color="txt_color_2" name="icons/general/nav/back" />
        </Box>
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

        <Box className={styles.headerItemsSection}>
          {isDemoMode && (
            <Box margin="xs">
              <Button
                onClick={handleRealPlayClick}
                className={styles.playButton}
                actionType="color1"
                intent="primary"
                iconLeft={
                  <Icon
                    size="s"
                    color="btn_primary_color_3"
                    name="icons/general/money"
                  />
                }
                iconOnly={isLandscape}
              >
                <AText breed="B" size="m">
                  {t('games.playForReal')}
                </AText>
              </Button>
            </Box>
          )}
          {!isGuest && (
            <Box margin="xs">
              <DepositButton
                isIconOnly={isLandscape}
                isQuickDepositMode={isShowQuickDepositNotification}
                classNames={{
                  depositButton: styles.depositButton,
                  amountSection: styles.depositAmountSection
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
