import { forwardRef, useMemo } from 'react';
import {
  DEMO_MODE,
  REAL_MODE,
  useGetGameURL,
  useGetLobbyPageUrl
} from '@namespace/games';
import { useIsLoggedIn } from '@namespace/user/src/store';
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
    const isLoggedIn = useIsLoggedIn();
    const getGameURL = useGetGameURL();
    const { gameCode, provider } = game;
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

    const link = useMemo(() => {
      return getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: !isLoggedIn ? DEMO_MODE : REAL_MODE,
        serviceURL: lobbyPageUrl,
        type: isDesktop || isLaunchOnTap ? 'launch' : 'preview'
      });
    }, [
      lobbyPageUrl,
      getGameURL,
      gameCode,
      provider,
      isDesktop,
      isLaunchOnTap,
      isLoggedIn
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
