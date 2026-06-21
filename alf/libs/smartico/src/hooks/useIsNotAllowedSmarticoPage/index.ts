import { useMatch } from 'react-router';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';

export const useIsNotAllowedSmarticoPage = (): boolean => {
  const { isDesktop } = useDeviceStore();
  const { gamePreview, deposit, games, casinoLive, instantGames } =
    useGeneralRoutes();

  const isGamesMatch = !!useMatch(
    `/:lang${games}${gamePreview}/:service/:game`
  );
  const isCasinoLiveMatch = !!useMatch(
    `/:lang${casinoLive}${gamePreview}/:service/:game`
  );
  const isInstantGamesMatch = !!useMatch(
    `/:lang${instantGames}${gamePreview}/:service/:game`
  );
  const isDepositMatch = !!useMatch(`/:lang${deposit}`);
  const isOnGamePage = isGamesMatch || isCasinoLiveMatch || isInstantGamesMatch;

  return (isOnGamePage || isDepositMatch) && !isDesktop;
};
