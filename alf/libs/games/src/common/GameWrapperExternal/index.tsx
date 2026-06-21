import { forwardRef, useMemo } from 'react';
import { REAL_MODE } from '../../constants';
import { useGetGameURL, useGetLobbyPageUrl } from '../../hooks';
import Game from '../Game';
import GameSkelet from '../GameSkelet';
import { IGameWrapperProps } from '../types';

// used outside of casino - tournament page games block / virtual popular games.
// doesn't depend on casino settings

export const GameWrapperExternal = forwardRef<
  HTMLDivElement,
  IGameWrapperProps
>(({ game, className, index, getGameUrl: getGameUrlProp, ...rest }, ref) => {
  const { casinoType, serviceUrl, gameBackTo } = rest;
  const getGameURL = useGetGameURL();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const link = useMemo(() => {
    if (getGameUrlProp) {
      return getGameUrlProp(game);
    }
    return getGameURL({
      gameCode: game.gameId,
      gameProvider: game.providerId,
      playMode: REAL_MODE,
      serviceURL: serviceUrl || lobbyPageUrl,
      type: 'launch',
      backTo: gameBackTo
    });
  }, [getGameUrlProp, getGameURL, game, lobbyPageUrl, serviceUrl, gameBackTo]);

  return game.isPlaceholder ? (
    <GameSkelet ref={ref} className={className} />
  ) : (
    <Game
      ref={ref}
      className={className}
      game={game}
      index={`regular-${index + 1}`}
      {...(link ? { link } : {})}
      {...rest}
    />
  );
});
