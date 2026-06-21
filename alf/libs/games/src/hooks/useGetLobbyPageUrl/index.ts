import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';

type Opts = {
  pageGeneralRouteName?: string;
  lobbyRouteName?: string;
};

export const useGetLobbyPageUrl = (
  casinoType?: CasinoTypeUnion,
  opts: Opts = {}
) => {
  const generalRoutes = useGeneralRoutes();
  const config = useComponentConfig();
  const { lobbyRouteName } = useCasinoSettings(casinoType);

  // FYI: lobbyRouteName is a new field name for a pageGeneralRouteName. leaving pageGeneralRouteName options here for a backward compatibility
  const actualPageGeneralRouteName: string =
    opts?.pageGeneralRouteName ||
    opts?.lobbyRouteName ||
    config?.pageGeneralRouteName ||
    config?.lobbyRouteName ||
    lobbyRouteName;

  return generalRoutes[actualPageGeneralRouteName];
};
