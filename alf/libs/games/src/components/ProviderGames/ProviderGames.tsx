import { useContext, useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext, useConfig } from '@namespace/cms';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetUserSegments } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import GamesSection from '../../common/GamesSection';
import { GAMES_LIST_PAGE_SIZE, ROWS_WITH_GAMES } from '../../constants';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useCasinoSettings,
  useGamesFilterAndPagination,
  useGetFeedName,
  useGetLobbyPageUrl,
  useGetURLFilters
} from '../../hooks';
import {
  gamesStoreActions,
  useGamesData,
  useGamesIsLoaded,
  useIsFeedDataLoading
} from '../../store';
import type { CasinoTypeUnion, INormalizedGame } from '../../types';

import styles from './index.module.css';

const DISABLED_PROVIDERS_INIT: string[] = [];

const { SET_IS_FEED_LOADING, GET_GAMES } = gamesStoreActions;

// FYI: used only on aviator page for now
type ProviderGamesProps = {
  id: string;
};

const ProviderGames = ({ id }: ProviderGamesProps) => {
  const { config } = useConfig(id);
  const {
    provider = '',
    excludeGameCodes = [],
    casinoType
  }: {
    provider?: string;
    excludeGameCodes?: string[];
    casinoType: CasinoTypeUnion;
  } = config ?? {};

  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const gamesData = useGamesData();

  const [selectedProviders, selectedCategory] = useGetURLFilters(casinoType);
  const feedName = useGetFeedName(casinoType);
  const isFeedLoading = useIsFeedDataLoading(feedName);
  const { t } = useI18n();

  const { games: providerGames } = useGamesFilterAndPagination({
    casinoType,
    provider,
    category: '',
    pageSize: GAMES_LIST_PAGE_SIZE
  });

  const platform = useGetPlatform();

  const [settings]: [{ casino?: { disabledProviders?: string[] } }] =
    useContext(SiteSettingsContext);

  const { casino = {} } = settings;

  // TODO: make sure it's not used anywhere and get rid of it
  const { disabledProviders = DISABLED_PROVIDERS_INIT } = casino;
  const filteredProviderGames = providerGames.filter(
    (game: INormalizedGame) => !excludeGameCodes.includes(game.gameCode)
  );
  const { serviceName } = useCasinoSettings(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isGamesLoaded = useGamesIsLoaded(feedName, platform);
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const { userInfoLoaded } = useUserInfoLoaded();

  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode
  } = useBlockPlayGameModal();

  const controls = useMemo(
    () => ({
      serviceName,
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: false,
      checkIfAvailableToPlayRealAndHandleBlockerModal
    }),
    [serviceName, lobbyPageUrl, checkIfAvailableToPlayRealAndHandleBlockerModal]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  useEffect(() => {
    if (!isGamesLoaded && feedName && !isFeedLoading && userInfoLoaded) {
      SET_IS_FEED_LOADING(true, feedName);
      GET_GAMES({
        disabledProviders,
        feedNames: feedName,
        platform,
        userSegments
      });
    }
  }, [
    disabledProviders,
    platform,
    feedName,
    userSegments,
    isFeedLoading,
    isGamesLoaded,
    userInfoLoaded
  ]);

  return (
    <>
      {BlockGameModalNode}
      {!isFeedLoading && !isEmpty(gamesData) && (
        <Box direction="column" className={styles.wrapper}>
          <AText breed="BU" size="l" className={styles.text}>
            {t('providerGames.otherGames.header')}
          </AText>
          <GamesSection
            config={config}
            key={`${selectedProviders.length}_${selectedCategory}`}
            games={filteredProviderGames}
            kind={ROWS_WITH_GAMES.ALL}
          />
        </Box>
      )}
    </>
  );
};

const ProviderGamesWrappedWithProvider = (props: ProviderGamesProps) => (
  <GamesControlsZustandProvider>
    <ProviderGames {...props} />
  </GamesControlsZustandProvider>
);

export default ProviderGamesWrappedWithProvider;
