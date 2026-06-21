import { CasinoTypeUnion } from '../../types';

export type LauncherOtherSettingsType = {
  casinoProvidersWithScrolling?: string[];
  casinoProvidersNoMobileRedirect?: string[];
  launcherTypeToDisabledProvidersIntegrationsMap?: {
    mobileLauncher?: string[];
  };
  isNeedMobileGameRedirect?: boolean;
  areProviderGamesShownOnShowGamePage?: boolean;
  enableLaunchCanonical?: boolean;
  isDemoToRealPlayPopupEnabled?: boolean;
  page404Config?: {
    casino?: {
      images?: string;
      text?: string;
      buttonLink?: string;
      buttonText?: string;
    };
  };
};

export type LauncherConfigType = {
  showInhouseJackpot?: boolean;
  casinoType: CasinoTypeUnion;
  seoGamesFeed?: string;
};
