import { useGeneralRoutes } from '@namespace/cms';
import { useSearchParams } from '@namespace/router';

const useNextPage = () => {
  const { from: locationFrom } = useSearchParams();
  const { register, home, registerSuccess } = useGeneralRoutes();

  return locationFrom === register ? registerSuccess : home;
};

export default useNextPage;
