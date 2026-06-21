import { FC, useMemo } from 'react';
import { useConfig, useOtherSettings } from '@namespace/cms';
import {
  useAccountStatuses,
  useIsFreeToPlayUser,
  useIsLoggedIn
} from '@namespace/user/src/store';
import GameLauncher from '../../common/GameLauncher';
import { DEMO_MODE, REAL_MODE } from '../../constants';
import useMandatoryDepositLimitRedirect from '../../hooks/useMandatoryDepositLimitRedirect';
import { UnavailablePlay } from '../GamePlay/components/CasinoPlay/components/UnavailablePlay';

import styles from './index.module.css';

type ServiceLauncherProps = {
  id: string;
};

const ServiceLauncher: FC<ServiceLauncherProps> = ({ id }) => {
  const isLoggedIn = useIsLoggedIn();
  const { config } = useConfig(id);
  const {
    hasDemoSupport = false,
    launchGameId: gameId,
    provider,
    providerServiceId
  }: {
    hasDemoSupport?: boolean;
    launchGameId: string;
    provider: string;
    providerServiceId?: number | string;
  } = config;

  const otherSettings = useOtherSettings();
  const {
    casinoProvidersWithScrolling = [],
    launcherTypeToDisabledProvidersIntegrationsMap
  }: {
    casinoProvidersWithScrolling?: Array<number | string>;
    launcherTypeToDisabledProvidersIntegrationsMap?: Record<string, number[]>;
  } = otherSettings;

  const providerServiceIdsWithDisabledIntegration = useMemo(
    () => launcherTypeToDisabledProvidersIntegrationsMap?.serviceLauncher || [],
    [launcherTypeToDisabledProvidersIntegrationsMap]
  );

  const isProviderIntegrationDisabled = useMemo(
    () =>
      providerServiceId &&
      providerServiceIdsWithDisabledIntegration.includes(
        Number(providerServiceId)
      ),
    [providerServiceId, providerServiceIdsWithDisabledIntegration]
  );

  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { isSuspendedUser, isAddictedUser } = useAccountStatuses();

  const playMode = hasDemoSupport && !isLoggedIn ? DEMO_MODE : REAL_MODE;

  useMandatoryDepositLimitRedirect({ playMode });

  const isScrollingEnabled = useMemo(
    () =>
      providerServiceId &&
      casinoProvidersWithScrolling.includes(Number(providerServiceId)),
    [providerServiceId, casinoProvidersWithScrolling]
  );

  if (playMode !== DEMO_MODE && !isFreeToPlayUser) {
    return (
      <UnavailablePlay withoutButton={isAddictedUser || isSuspendedUser} />
    );
  }

  return (
    <GameLauncher
      key={gameId}
      gameId={gameId}
      provider={provider}
      className={`${styles.iframe} ${styles[provider]}`}
      playMode={playMode}
      scrolling={isScrollingEnabled ? 'yes' : 'no'}
      isService={true}
      isProviderIntegrationDisabled={Boolean(isProviderIntegrationDisabled)}
    />
  );
};

export default ServiceLauncher;
