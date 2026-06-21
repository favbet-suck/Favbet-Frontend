import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedRedirect } from '@namespace/i18n';
import { useUserInfoLoaded } from '@namespace/user/src/store';

export const PromotionsWidget = () => {
  const { promotions } = useGeneralRoutes();
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();

  if (userInfoLoaded && !isLoggedIn) {
    return <LocalizedRedirect to={promotions} />;
  }

  return null;
};
