import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { isEmpty, uniqueId } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  GamesControlsZustandProvider,
  gamesPlaceholder,
  useCasinoSettings,
  useGamesControlsZustandCtxActions,
  useGetIsMainLobby,
  useGetLobbyPageUrl
} from '@namespace/games';
import { useMatchPath } from '@namespace/router';
import { GamesSection } from '../../../GamesSection';

import styles from './index.module.css';

const withFetchingSkeleton =
  (Component) =>
  ({ isLoading, skeletonCount = 3, config, ...props }) =>
    isLoading ? (
      <>
        {[...Array(skeletonCount)].map(() => (
          <GamesSection
            key={uniqueId('skeleton-')}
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

const GamesLayout = ({
  key,
  config,
  children,
  filters: FiltersComponent = null
}) => {
  const { casinoType } = config;

  const { serviceName } = useCasinoSettings(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const isMainLobby = useGetIsMainLobby();

  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const isLobbyFilteredCasinoGames = !isEmpty(
    useMatchPath([`${lobbyPageUrl}/:category`], {
      isReturnFullMatch: true
    })
  );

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
    <Box
      direction="column"
      className={clsx({ [styles.games]: !isMainLobby })}
      id="casino-games-wrapper"
    >
      {FiltersComponent}
      <Box
        key={key}
        className={clsx(
          styles.content,
          isLobbyFilteredCasinoGames && styles.filteredGamesContent
        )}
        direction="column"
      >
        {children}
      </Box>
    </Box>
  );
};

const GamesLayoutWrappedWithProvider = (props) => (
  <GamesControlsZustandProvider>
    <GamesLayout {...props} />
  </GamesControlsZustandProvider>
);

export default withFetchingSkeleton(GamesLayoutWrappedWithProvider);
