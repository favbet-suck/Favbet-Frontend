import { memo, useEffect, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  GamesControlsZustandProvider,
  gamesPlaceholder,
  useCasinoSettings,
  useGamesControlsZustandCtxActions,
  useGetLobbyPageUrl
} from '@namespace/games';
import { GamePreviewPopup } from '../../../GamePreviewPopup';
import { GamesSection } from '../../../GamesSection';

import styles from './index.module.css';

const withFetchingSkeleton =
  (Component) =>
  ({ isLoading, config, ...props }) =>
    isLoading ? (
      <>
        {[1, 2, 3].map((value) => (
          <GamesSection
            key={value}
            config={config}
            title="casinoGames.section.skelet.title"
            viewAll={null}
            games={gamesPlaceholder}
            isFetching={isLoading}
            isNeedSlider={true}
          />
        ))}
      </>
    ) : (
      <Component config={config} isLoading={isLoading} {...props} />
    );

const Games = memo(({ config, pathname, children }) => {
  const { casinoType } = config;
  const { isDesktop } = useDeviceStore();

  const { serviceName } = useCasinoSettings(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const controls = useMemo(
    () => ({
      serviceName,
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: true
    }),
    [lobbyPageUrl, serviceName]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  return (
    <>
      <Box
        direction="column"
        className={styles.games}
        id="casino-games-wrapper"
      >
        <Box className={styles.content} direction="column" key={pathname}>
          {children}
        </Box>
      </Box>
      {!isDesktop && <GamePreviewPopup />}
    </>
  );
});

const GamesWrappedWithProvider = (props) => (
  <GamesControlsZustandProvider>
    <Games {...props} />
  </GamesControlsZustandProvider>
);

export default withFetchingSkeleton(GamesWrappedWithProvider);
