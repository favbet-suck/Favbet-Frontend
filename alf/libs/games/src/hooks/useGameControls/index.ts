import { useCallback } from 'react';
import { noop } from 'lodash-es';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useHistory } from '@namespace/router';
import { useLudomanInVerification } from '@namespace/user';
import {
  useIsAddictedUser,
  useIsFreeToPlayUser,
  useIsLoggedIn
} from '@namespace/user/src/store';
import { IAnalyticGameAttributesType } from '../../common/Controls/types';
import { AdditionalLogActionAttributesType } from '../../common/types';
import { CONTROL_MODE_TYPES, DEMO_MODE, REAL_MODE } from '../../constants';
import { useGamesControlsZustandCtxStore } from '../../gamesControlsStore';
import { useGetRecentlyPlayedGamesIds, useProvider } from '../../store';
import {
  CasinoTypeUnion,
  GameModeUnion,
  INormalizedGame,
  OnGameClick
} from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';
import { useGetFeedName } from '../useGetFeedName';
import { useGetGameURL } from '../useGetGameURL';
import { useGetLobbyPageUrl } from '../useGetLobbyPageUrl';
import { useNavigateToGameLaunch } from '../useNavigateToGameLaunch';

type UseGameControlsProps = {
  serviceURL?: string;
  game: INormalizedGame;
  controlsMode?: string;
  onUnAuthorizedPlay?: () => void;
  onCancelUnAuthorizedPlay?: () => void;
  setIsDisplayUnavailableScreen?: (value: boolean) => void;
  onGameClick?: OnGameClick;
  gameIndex?: string | number;
  casinoType?: CasinoTypeUnion;
  backTo?: string;
  isNativeApp?: boolean;
  sectionName?: string;
  categoryName?: string;
  isGamesInfoPage?: boolean;
  additionalLogActionAttributes?: AdditionalLogActionAttributesType;
};

export const useGameControls = ({
  serviceURL,
  game,
  controlsMode = CONTROL_MODE_TYPES.REDIRECT,
  onUnAuthorizedPlay,
  onCancelUnAuthorizedPlay,
  setIsDisplayUnavailableScreen,
  onGameClick = noop,
  gameIndex = 0,
  casinoType,
  isGamesInfoPage,
  sectionName,
  categoryName,
  additionalLogActionAttributes,
  isNativeApp = false,
  backTo
}: UseGameControlsProps) => {
  const { checkIfAvailableToPlayRealAndHandleBlockerModal } =
    useGamesControlsZustandCtxStore();

  const isLoggedIn = useIsLoggedIn();
  const { gameCode, provider } = game;
  const { push } = useHistory();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const isAddictedUser = useIsAddictedUser();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const logAmplitude = useLogAmplitude();
  const actualServiceURL = serviceURL || lobbyPageUrl;
  const { showNotification: showLudomanNotification } =
    useLudomanInVerification();
  const feedName = useGetFeedName(casinoType);
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
    suggesterServiceEntityName,
    feedName
  );
  const { serviceId } = useProvider(provider);

  const launchGame = useCallback(
    (mode: GameModeUnion) => {
      onGameClick({
        isDemo: mode === DEMO_MODE,
        gameName: game.gameCode,
        launchGameId: game.launchGameId,
        casinoProvider: game.provider,
        gameOrder: gameIndex || 'preview',
        casinoType
      });
      const launchURL = getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: mode,
        serviceURL: actualServiceURL,
        type: 'launch',
        backTo
      });
      navigateToGameLaunch(launchURL, {
        isReplace: controlsMode === CONTROL_MODE_TYPES.LAUNCH
      });
    },
    [
      onGameClick,
      game.gameCode,
      game.launchGameId,
      game.provider,
      gameIndex,
      casinoType,
      getGameURL,
      gameCode,
      provider,
      actualServiceURL,
      backTo,
      navigateToGameLaunch,
      controlsMode
    ]
  );

  const launchDemo = useCallback(() => launchGame(DEMO_MODE), [launchGame]);

  const launchReal = useCallback(() => launchGame(REAL_MODE), [launchGame]);

  const onRealPlayClick = useCallback(() => {
    if (!isFreeToPlayUser && setIsDisplayUnavailableScreen) {
      setIsDisplayUnavailableScreen(true);
    } else if (!isLoggedIn && onUnAuthorizedPlay) {
      onUnAuthorizedPlay();
    } else if (onCancelUnAuthorizedPlay) {
      onCancelUnAuthorizedPlay();
      showLudomanNotification();
      launchReal();
    } else {
      showLudomanNotification();
      launchReal();
    }
  }, [
    isFreeToPlayUser,
    onUnAuthorizedPlay,
    launchReal,
    isLoggedIn,
    showLudomanNotification,
    setIsDisplayUnavailableScreen,
    onCancelUnAuthorizedPlay
  ]);

  const handleRealPlayClick = useCallback(() => {
    const { isAvailablePlayReal } =
      checkIfAvailableToPlayRealAndHandleBlockerModal?.({
        game,
        serviceURL: actualServiceURL,
        isGameOpenedFromLauncher: controlsMode === CONTROL_MODE_TYPES.LAUNCH,
        backTo
      }) ?? {
        isAvailablePlayReal: true
      };
    if (!isAvailablePlayReal) {
      return undefined;
    }
    const isRecentlyPlayedGame = recentlyPlayedGamesIds?.includes(game.gameId);
    const attributes: IAnalyticGameAttributesType = {
      game_name: game.gameId,
      game_id: Number(game.launchGameId),
      provider_name: game.providerId,
      provider_id: Number(serviceId),
      game_mode: 'real_money',
      recently_played: 'no'
    };

    attributes.recently_played = isRecentlyPlayedGame ? 'yes' : 'no';

    if (!isGamesInfoPage) {
      attributes.category_name = sectionName || categoryName;
    }

    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
      attributes: { ...attributes, ...(additionalLogActionAttributes ?? {}) },
      isMatchPath: true
    });

    return isNativeApp
      ? push(`${actualServiceURL}/open/game?gameId=${gameCode}`)
      : onRealPlayClick();
  }, [
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    game,
    actualServiceURL,
    controlsMode,
    recentlyPlayedGamesIds,
    serviceId,
    isGamesInfoPage,
    logAmplitude,
    additionalLogActionAttributes,
    isNativeApp,
    push,
    gameCode,
    onRealPlayClick,
    sectionName,
    categoryName,
    backTo
  ]);

  const handleDemoPlayClick = useCallback(() => {
    const isRecentlyPlayedGame = recentlyPlayedGamesIds?.includes(game.gameId);
    const attributes: IAnalyticGameAttributesType = {
      game_name: game.gameId,
      game_id: Number(game.launchGameId),
      provider_name: game.providerId,
      provider_id: Number(serviceId),
      game_mode: 'demo',
      recently_played: 'no'
    };

    if (isLoggedIn) {
      attributes.recently_played = isRecentlyPlayedGame ? 'yes' : 'no';
    }

    if (!isGamesInfoPage) {
      attributes.category_name = sectionName || categoryName;
    }

    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
      attributes: { ...attributes, ...(additionalLogActionAttributes ?? {}) },
      isMatchPath: true
    });

    if (isAddictedUser && setIsDisplayUnavailableScreen) {
      setIsDisplayUnavailableScreen(true);
    } else if (onCancelUnAuthorizedPlay) {
      onCancelUnAuthorizedPlay();
      launchDemo();
    } else {
      launchDemo();
    }
  }, [
    recentlyPlayedGamesIds,
    game.gameId,
    game.launchGameId,
    game.providerId,
    serviceId,
    isLoggedIn,
    isGamesInfoPage,
    logAmplitude,
    additionalLogActionAttributes,
    isAddictedUser,
    setIsDisplayUnavailableScreen,
    onCancelUnAuthorizedPlay,
    sectionName,
    categoryName,
    launchDemo
  ]);

  return { handleRealPlayClick, handleDemoPlayClick, actualServiceURL };
};
