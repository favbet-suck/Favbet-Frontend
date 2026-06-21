import { Box, Overlay } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Loader, Meta } from '@namespace/common';
import {
  DEMO_MODE,
  REAL_MODE,
  useGameLaunch,
  useGetLobbyPageUrl,
  useProvider
} from '@namespace/games';
import { useExclusion } from '@namespace/responsible-gambling';
import { useSearchParams } from '@namespace/router';
import { NoData } from '../../../../../components/common/NoData';
import { CasinoPlayGamesSection } from './CasinoPlayGamesSection';
import { LocalGameFrame } from './LocalGameFrame';
import { PlayHeader } from './PlayHeader';

import styles from './index.module.css';

const CasinoPlay = ({ config, game, casinoType, showInhouseJackpot }) => {
  const { hasControls } = config;
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { playMode = DEMO_MODE } = useSearchParams();
  const { casinoFullScreenProviders } = useOtherSettings();
  const { providerName } = useProvider(game?.provider);
  const { isLoading, isUserSelfExcluded } = useExclusion();

  const { handlePlayModeClick } = useGameLaunch({
    game,
    casinoType
  });

  if (game && !isLoading) {
    const metaParams = [game.gameName, providerName];

    return (
      <>
        <Box direction="column" className={styles.casinoPlay}>
          <Meta replacers={metaParams} isWithOgElements={true} />
          <PlayHeader
            casinoType={casinoType}
            game={game}
            hasControls={hasControls}
            playMode={playMode}
            setPlayMode={handlePlayModeClick}
            serviceURL={lobbyPageUrl}
          />
          {isUserSelfExcluded && playMode === REAL_MODE ? (
            <NoData
              className={styles.selfExcludedUserNitification}
              image="general/shield_exclamation"
              titleKey="web.games.blocked.selfexcluded.title"
              hintKey="web.games.blocked.selfexcluded.subtitle"
              buttonHint="web.games.blocked.selfexcluded.button"
              actionUrl={lobbyPageUrl}
            />
          ) : (
            <Box bottom="m" align="center" className={styles.casinoPlayContent}>
              <LocalGameFrame
                mode={playMode}
                setPlayMode={handlePlayModeClick}
                game={game}
                fullScreenProviders={casinoFullScreenProviders}
                showInhouseJackpot={showInhouseJackpot}
                lobbyPageUrl={lobbyPageUrl}
              />
            </Box>
          )}
        </Box>
        <Box className={styles.casinoPlayRecommendedWrapper}>
          <Box direction="column" className={styles.casinoPlayRecommended}>
            <CasinoPlayGamesSection casinoType={casinoType} config={config} />
          </Box>
        </Box>
      </>
    );
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.loader }}>
      <Loader />
    </Overlay>
  );
};

export default CasinoPlay;
