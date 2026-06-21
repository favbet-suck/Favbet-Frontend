import { forwardRef, useMemo } from 'react';
import { REAL_MODE, useGetGameURL, useGetLobbyPageUrl } from '@namespace/games';
import { useIsFreeToPlayUser } from '@namespace/user/src/store';
import { IGameWrapperProps } from '../../types';
import { GameItem } from '../GameItem';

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

    const link = useMemo(() => {
      return getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: REAL_MODE,
        serviceURL: lobbyPageUrl,
        type:
          (isDesktop && isFreeToPlayUser) || isLaunchOnTap
            ? 'launch'
            : 'preview'
      });
    }, [lobbyPageUrl, game, getGameURL]);

    return (
      <GameItem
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
