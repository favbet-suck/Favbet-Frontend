import { useContext } from 'react';
import { useParams } from 'react-router';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import {
  PureLauncher,
  useGetGameGoBackPathV2,
  useProvider
} from '@namespace/games';
import GameSetup from './components/GameSetup';

import styles from './index.module.css';

export const LocalGameFrame = ({
  mode,
  fullScreenProviders = [],
  game,
  lobbyPageUrl,
  setPlayMode,
  isGameSetupVisible
}) => {
  const [settings = {}] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings;
  const { casinoProvidersWithScrolling = [] } = otherSettings;
  const { provider, gameCode } = useParams();
  const { serviceId: providerServiceId } = useProvider(game?.provider);
  const isScrollingEnabled =
    casinoProvidersWithScrolling.includes(providerServiceId);
  const { gameGoBackPath } = useGetGameGoBackPathV2(lobbyPageUrl);

  return (
    <Box className={styles.wrapper}>
      <GameSetup
        game={game}
        visible={isGameSetupVisible}
        setPlayMode={setPlayMode}
      />
      <PureLauncher
        gameErrorProps={{
          isShowButtonErrorPage: !isGameSetupVisible
        }}
        className={styles.iframe}
        gameId={game?.launchGameId}
        gameCode={game?.gameCode || gameCode}
        isFullScreenAllowed={fullScreenProviders.includes(providerServiceId)}
        isWithRedirect={false}
        playMode={mode}
        provider={provider}
        lobbyUrl={`${window.location.origin}${gameGoBackPath}`}
        scrolling={isScrollingEnabled ? 'yes' : 'no'}
        classNames={{
          loaderWrapper: styles.loaderWrapper,
          errorWrapper: styles.errorWrapper
        }}
      />
    </Box>
  );
};
