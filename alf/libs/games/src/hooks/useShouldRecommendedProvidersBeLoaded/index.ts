import { useOtherSettings } from '@namespace/cms';
import { useIsLoggedIn } from '@namespace/user/src/store';

export const useShouldRecommendedProvidersBeLoaded = () => {
  const isLoggedIn = useIsLoggedIn();
  const {
    isWithRecommendedProviders = false
  }: { isWithRecommendedProviders: boolean } = useOtherSettings();

  return isWithRecommendedProviders && isLoggedIn;
};
