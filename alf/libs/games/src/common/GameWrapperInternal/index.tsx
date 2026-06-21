import { forwardRef, useMemo } from 'react';
import { useIsFreeToPlayUser } from '@namespace/user/src/store';
import { useGetGameURL, useGetLobbyPageUrl } from '../../hooks';
import { GameModeUnion } from '../../types';
import Game from '../Game';
import GameSkelet from '../GameSkelet';
import { IGameWrapperProps } from '../types';

// used on casino pages - casino / casino live / instant games. depends on casino settings for each type
export const GameWrapperInternal = forwardRef<
  HTMLDivElement,
  IGameWrapperProps
>(
  (
    {
      game,
      className,
      index,
      isDesktop,
      casinoType,
      isLaunchOnTap = false,
      ...rest
    },
    ref
  ) => {
    const getGameURL = useGetGameURL();
    const { gameCode, provider } = game;
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const isFreeToPlayUser = useIsFreeToPlayUser();
    const playMode: GameModeUnion = 'real';
    const link = useMemo(() => {
      return getGameURL({
        gameCode,
        gameProvider: provider,
        playMode,
        serviceURL: lobbyPageUrl,
        type:
          (isDesktop && isFreeToPlayUser) || isLaunchOnTap
            ? 'launch'
            : 'preview'
      });
    }, [lobbyPageUrl, game, getGameURL]);

    return game.isPlaceholder ? (
      <GameSkelet ref={ref} className={className} />
    ) : (
      <Game
        ref={ref}
        className={className}
        game={game}
        index={`regular-${index + 1}`}
        link={link}
        isDesktop={isDesktop}
        casinoType={casinoType}
        isLaunchOnTap={isLaunchOnTap}
        {...rest}
      />
    );
  }
);
