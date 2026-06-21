import { forwardRef, useMemo } from 'react';
import { DEMO_MODE, useGetGameURL, useGetLobbyPageUrl } from '@namespace/games';
import { GameItem } from '../GameItem';

export const GameWrapperInternal = forwardRef(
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

    const link = useMemo(() => {
      return getGameURL(
        {
          gameCode,
          gameProvider: provider,
          playMode: DEMO_MODE,
          serviceURL: lobbyPageUrl,
          type: isDesktop || isLaunchOnTap ? 'launch' : 'preview'
        },
        {
          isPlayModeInSearch: false
        }
      );
    }, [
      lobbyPageUrl,
      getGameURL,
      gameCode,
      provider,
      isDesktop,
      isLaunchOnTap
    ]);

    return (
      <GameItem
        {...rest}
        ref={ref}
        className={className}
        game={game}
        index={`regular-${index + 1}`}
        isDesktop={isDesktop}
        casinoType={casinoType}
        isLaunchOnTap={isLaunchOnTap}
        link={link}
      />
    );
  }
);
