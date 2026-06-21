import React, { useEffect, useMemo, useRef } from 'react';
import { AText, Box, Overlay, useOnOnlyClickOutside } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { replaceRouterState } from '@namespace/router';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions,
  useGamesControlsZustandCtxStore
} from '../../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useCasinoSettings,
  useGetCasinoShowGameCategory,
  useGetFeedName,
  usePreventScroll,
  useQueryParamsObserver
} from '../../../hooks';
import {
  useCategory,
  useGamesData,
  useGetFeedCategoryGames,
  useGetGame,
  useGetRecommendedGamesIds
} from '../../../store';
import { INormalizedGame } from '../../../types';
import { GamesListWithPossibleScrollAndResize } from '../../GamesList/GamesListWithPossibleScrollAndResize';
import GameInfoWithControls from './GameInfoWithControls';
import { GamePreviewModalProps, GamesProps, UserGamesProps } from './types';

import styles from './index.module.css';

const Games = ({ casinoType, config, games }: GamesProps) => {
  const logAmplitude = useLogAmplitude();

  const onGameClick = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_SHOW_GAME_POPUP,
      attributes: {
        action: 'recommended'
      }
    });
  };

  return (
    <GamesListWithPossibleScrollAndResize
      config={config}
      games={games}
      kind={1}
      areGamesCardsMinimised={true}
      casinoType={casinoType}
      onTapGameClick={onGameClick}
      shouldModifyBrowserHistoryEntry={true}
      classNames={{
        cardItemClassName: styles.recommendedGameCard
      }}
    />
  );
};

const UserGames = ({ casinoType, config, feedName, game }: UserGamesProps) => {
  const filteredGamesRef = useRef<INormalizedGame[]>([]);
  const previousSelectedGame = useRef<INormalizedGame | undefined>(undefined);

  const { t } = useI18n();
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);

  const recommendedGamesIds = useGetRecommendedGamesIds(
    suggesterServiceEntityName,
    feedName
  );

  const gamesData = useGamesData();

  const recommendedGames = useMemo(
    () => recommendedGamesIds.map((gameId) => gamesData[gameId]),
    [gamesData, recommendedGamesIds]
  );

  const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);
  const categoryGames = useGetFeedCategoryGames(showGameCategoryId, feedName);

  const category = useCategory(showGameCategoryId, feedName);

  const games = recommendedGames.length ? recommendedGames : categoryGames;

  const filteredGames = useMemo(() => {
    if (filteredGamesRef.current.length && previousSelectedGame.current) {
      const replaceGameIndex = filteredGamesRef.current.findIndex(
        (g) => g.gameId === game.gameCode
      );
      filteredGamesRef.current[replaceGameIndex] = previousSelectedGame.current;
      previousSelectedGame.current = game;

      return filteredGamesRef.current;
    }

    const filteredGamesDuplicate = games.filter(
      (item) => item.gameId !== game.gameId
    );
    filteredGamesRef.current = filteredGamesDuplicate;
    previousSelectedGame.current = game;

    return filteredGamesDuplicate;
  }, [games, game]);

  const title = recommendedGames.length
    ? t('content.games.category.recommended')
    : category?.title;

  return (
    <>
      <AText breed="BU" size="l" color="txt_color_3">
        {title}
      </AText>
      <Games config={config} games={filteredGames} casinoType={casinoType} />
    </>
  );
};

const GamePreview = ({
  casinoType,
  lobbyPageUrl,
  config,
  onGameLaunch
}: GamePreviewModalProps) => {
  const containerRef = useRef(null);
  const logAmplitude = useLogAmplitude();
  const { isBlockGamePlayModalOpen } = useGamesControlsZustandCtxStore();
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();
  const { serviceName } = useCasinoSettings(casinoType);

  const params = useQueryParamsObserver();
  const popupGamePreviewId = params.get('popupGamePreviewId');

  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode,
    isOpen
  } = useBlockPlayGameModal();

  /**
   * Need separate context for controlling favorites button display
   */
  const controls = useMemo(
    () => ({
      serviceName,
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: true,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      isBlockGamePlayModalOpen: isOpen
    }),
    [
      lobbyPageUrl,
      serviceName,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      isOpen
    ]
  );

  const game = useGetGame(popupGamePreviewId as string);

  const feedName = useGetFeedName(casinoType);

  const handleClose = () => {
    if (!isBlockGamePlayModalOpen) {
      const url = new URL(window.location.href);
      url.searchParams.delete('popupGamePreviewId');
      replaceRouterState({}, '', url);
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_SHOW_GAME_POPUP,
        attributes: {
          action: 'close'
        }
      });
    }
  };

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  usePreventScroll(true);
  useOnOnlyClickOutside(handleClose, containerRef, { capture: true });

  const { showTags = true } = config;

  if (!game) {
    return null;
  }

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.overlay
      }}
    >
      <Box
        data-role="game-preview-popup"
        direction="column"
        justify="start"
        className={styles.modalWrapper}
        ref={containerRef}
      >
        <Box className={styles.modalBody} direction="column" gap="ms">
          {BlockGameModalNode}
          <GameInfoWithControls
            game={game}
            handleClose={handleClose}
            casinoType={casinoType}
            lobbyPageUrl={lobbyPageUrl}
            showTags={showTags}
            onGameLaunch={onGameLaunch}
          />
          <Box gap="m" direction="column" className={styles.recommendedGames}>
            <UserGames
              feedName={feedName}
              casinoType={casinoType}
              config={config}
              game={game}
            />
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};

export default (props: GamePreviewModalProps) => (
  <GamesControlsZustandProvider>
    <GamePreview {...props} />
  </GamesControlsZustandProvider>
);
