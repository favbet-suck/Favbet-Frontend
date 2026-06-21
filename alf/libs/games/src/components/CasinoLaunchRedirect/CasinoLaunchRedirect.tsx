import { useEffect } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useHistory, useRouteParams, useSearchParams } from '@namespace/router';
import { DEMO_MODE } from '../../constants';
import { useGetGameURL } from '../../hooks';

const CasinoLaunchRedirect = () => {
  const { isDesktop } = useDeviceStore();
  const { casinoLaunchRedirect } = useGeneralRoutes();
  const { replace } = useHistory();
  const getGameURL = useGetGameURL();
  const { provider, service } = useRouteParams(
    `/:service${casinoLaunchRedirect}/:provider/`
  );
  const {
    playMode = DEMO_MODE,
    desktopGameCode,
    mobileGameCode
  } = useSearchParams();

  useEffect(() => {
    if (
      provider &&
      service &&
      ((isDesktop && desktopGameCode) || (!isDesktop && mobileGameCode))
    ) {
      replace(
        getGameURL({
          gameCode: isDesktop ? desktopGameCode : mobileGameCode,
          gameProvider: provider,
          playMode,
          serviceURL: `/${service}`,
          type: 'launch'
        })
      );
    } else if (service) {
      replace(`/${service}`);
    }
  }, [
    isDesktop,
    provider,
    service,
    desktopGameCode,
    mobileGameCode,
    getGameURL,
    replace
  ]);

  return <></>;
};

export default CasinoLaunchRedirect;
