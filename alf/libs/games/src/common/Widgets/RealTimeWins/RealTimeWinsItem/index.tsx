import { forwardRef, useCallback, useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import type { CurrencyCodesType } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { CASINO_TYPE_MAP, REAL_MODE } from '../../../../constants';
import { useGamesControlsZustandCtxStore } from '../../../../gamesControlsStore';
import {
  useCasinoSettings,
  useGetFeedName,
  useGetLobbyPageUrl
} from '../../../../hooks';
import {
  useGetRecentlyPlayedGamesIds,
  useProvider
} from '../../../../store/selectors';
import type { CasinoTypeUnion, INormalizedGame } from '../../../../types';
import GameImage from '../../../Game/GameImage';

import styles from './index.module.css';

type Props = {
  userId: string;
  amount: number;
  currency: CurrencyCodesType;
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  getGameURL: (args: {
    gameCode: string;
    gameProvider: string;
    playMode: string;
    serviceURL: string;
    type: 'launch' | 'redirect';
  }) => string;
  rotationInterval: number;
  style?: React.CSSProperties;
  navigateToGameLaunch: (url: string) => void;
};

export const RealTimeWinsItem = forwardRef<HTMLDivElement, Props>(
  (
    {
      userId,
      amount,
      currency,
      game,
      casinoType,
      getGameURL,
      rotationInterval,
      style,
      navigateToGameLaunch
    },
    ref
  ) => {
    const { c } = useI18n();
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const logAmplitude = useLogAmplitude();
    const isLoggedIn = useIsLoggedIn();

    const { checkIfAvailableToPlayRealAndHandleBlockerModal } =
      useGamesControlsZustandCtxStore();

    const feedName = useGetFeedName(casinoType);
    const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
    const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
      suggesterServiceEntityName,
      feedName
    );

    const {
      gameName = '',
      provider = '',
      providerId = '',
      gameId = '',
      launchGameId = '',
      providerName = ''
    } = game || {};
    const { serviceId } = useProvider(provider);

    const sectionName = useMemo(() => {
      const type =
        casinoType === 'all'
          ? ('casino' as const)
          : (casinoType as Exclude<CasinoTypeUnion, 'all'>);
      return CASINO_TYPE_MAP[type] || CASINO_TYPE_MAP.casino;
    }, [casinoType]);

    const attributes = useMemo(() => {
      const isRecentlyPlayedGame = recentlyPlayedGamesIds?.includes(gameId);

      return {
        game_name: gameName,
        game_id: Number(launchGameId),
        provider_name: providerName,
        provider_id: Number(serviceId),
        section_name: sectionName,
        category_name: 'Current winners',
        game_mode: 'real_money' as const,
        ...(isLoggedIn
          ? { recently_played: isRecentlyPlayedGame ? 'yes' : 'no' }
          : {})
      };
    }, [
      recentlyPlayedGamesIds,
      gameId,
      gameName,
      launchGameId,
      providerName,
      serviceId,
      sectionName,
      isLoggedIn
    ]);

    const onGameClick = useCallback(() => {
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
        attributes
      });
      logAction(LOG_ACTIONS.REAL_TIME_WINS_OPEN_GAME, attributes);

      const { isAvailablePlayReal } =
        checkIfAvailableToPlayRealAndHandleBlockerModal?.({
          game,
          serviceURL: lobbyPageUrl
        }) ?? {
          isAvailablePlayReal: true
        };
      if (isAvailablePlayReal) {
        const gameUrl = getGameURL({
          gameCode: gameId,
          gameProvider: providerId,
          playMode: REAL_MODE,
          serviceURL: lobbyPageUrl,
          type: 'launch'
        });

        navigateToGameLaunch(gameUrl);
      }
    }, [
      logAmplitude,
      attributes,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      game,
      getGameURL,
      gameId,
      providerId,
      lobbyPageUrl,
      navigateToGameLaunch
    ]);

    if (!game) {
      return null;
    }

    return (
      <Box
        ref={ref}
        className={styles.wrapper}
        onClick={onGameClick}
        style={{
          ...style,
          transition: `transform ${rotationInterval}ms linear`
        }}
        data-role="real-time-wins-item"
      >
        <Box
          className={styles.absolute}
          data-role="real-time-wins-item-inner-wrapper"
        >
          <Box
            className={styles.container}
            data-role="real-time-wins-item-container"
          >
            <Box
              className={styles.gameImage}
              data-role="real-time-wins-item-image"
            >
              <GameImage
                onImageLoad={() => {}}
                game={game}
                isWideGame={false}
                turnOffJackpotTickers={true}
                dontShowGameNameOnPlaceholder={true}
              />
            </Box>
            <Box
              className={styles.content}
              data-role="real-time-wins-item-content"
            >
              <AText
                breed="B"
                size="s"
                color="txt_color_3"
                data-role="real-time-wins-item-user-id"
              >
                {userId}
              </AText>
              <AText
                color="txt_color_7"
                className={styles.gameName}
                breed="R"
                size="s"
                data-role="real-time-wins-item-game-name"
              >
                {gameName}
              </AText>
              <Box
                className={styles.contentPrice}
                gap="xxs"
                data-role="real-time-wins-item-amount-wrapper"
              >
                <AText
                  breed="B"
                  color="txt_color_3"
                  size="xl"
                  data-role="real-time-wins-item-amount-text"
                >
                  {amount}
                </AText>
                <AText
                  breed="B"
                  color="txt_color_3"
                  size="xl"
                  data-role="real-time-wins-item-currency-text"
                >
                  {c.formatCurrencySymbol(currency)}
                </AText>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }
);
