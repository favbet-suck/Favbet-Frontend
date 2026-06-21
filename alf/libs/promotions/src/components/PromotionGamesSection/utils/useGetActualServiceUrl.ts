import { useGeneralRoutes } from '@namespace/cms';
import { CASINO_TYPE, useCasinoSettings } from '@namespace/games';

export const useGetActualServiceUrl = (serviceUrl: string) => {
  const generalRoutes = useGeneralRoutes();
  const { lobbyRouteName: defaultLobbyRoute } = useCasinoSettings(
    CASINO_TYPE.CASINO
  );

  if (serviceUrl) {
    return serviceUrl;
  }

  return generalRoutes[defaultLobbyRoute];
};
