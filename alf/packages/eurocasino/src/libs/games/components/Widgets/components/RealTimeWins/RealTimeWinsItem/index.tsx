import { forwardRef, useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { REAL_MODE, useGetLobbyPageUrl } from '@namespace/games';
import {
  CasinoTypeUnion,
  GameModeUnion,
  GameUrlType,
  IGameWithPlaceholder
} from '@namespace/games/src/types';
import { CurrencyCodesType } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { GameImage } from '../../../../GameItem/GameImage';

import styles from './index.module.css';

type RealTimeWinsItemProps = {
  userId: string;
  amount: number;
  currency: CurrencyCodesType;
  game?: IGameWithPlaceholder;
  casinoType: CasinoTypeUnion;
  getGameURL: (params: {
    gameCode: string;
    gameProvider: string;
    playMode: GameModeUnion;
    serviceURL: string;
    type: GameUrlType;
  }) => string;
  rotationInterval: number;
  style?: React.CSSProperties;
  navigateToGameLaunch: (
    gameUrl: string,
    options?: {
      isReplace?: boolean;
    }
  ) => void;
};

export const RealTimeWinsItem = forwardRef<
  HTMLDivElement,
  RealTimeWinsItemProps
>(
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

    const {
      gameName = '',
      providerId = '',
      gameId = '',
      gameCode = '',
      launchGameId = ''
    } = game || {};

    const onGameClick = useCallback(() => {
      if (isEmpty(game)) {
        return;
      }

      logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
        event: 'casino_games',
        isDemo: false,
        gameName: gameCode,
        launchGameId,
        casinoProvider: providerId,
        gameOrder: gameName,
        casinoType,
        casinoCategory: 'All games || Realtime wins'
      });

      const gameUrl = getGameURL({
        gameCode: gameId,
        gameProvider: providerId,
        playMode: REAL_MODE,
        serviceURL: lobbyPageUrl,
        type: 'launch'
      });

      navigateToGameLaunch(gameUrl);
    }, [
      casinoType,
      gameCode,
      gameName,
      launchGameId,
      gameId,
      getGameURL,
      lobbyPageUrl,
      providerId,
      navigateToGameLaunch
    ]);

    return (
      <Box
        ref={ref}
        className={styles.realTimeWinItem}
        onClick={onGameClick}
        style={{
          ...style,
          transition: `transform ${rotationInterval}ms linear`
        }}
      >
        <AText breed="R" size="xs">
          {userId}
        </AText>
        <AText className={styles.gameName} breed="B" size="xs">
          {gameName}
        </AText>

        <Box className={styles.imageContainer}>
          <GameImage
            game={game}
            isWideGame={false}
            sizes="35px"
            sizesRange="128-128"
            isRenderDefaultImgTag={true}
            isPlaceholderNameVisible={false}
          />
          <Box className={styles.winAmountWrapper}>
            <AText breed="B" color="txt_color_5" size="m">
              {`${Math.round(Number(amount))} ${c.formatCurrencySymbol(currency)}`}
            </AText>
          </Box>
        </Box>
      </Box>
    );
  }
);
