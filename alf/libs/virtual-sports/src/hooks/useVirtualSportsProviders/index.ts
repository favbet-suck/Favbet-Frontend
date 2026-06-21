import { useContext, useMemo } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { PROVIDERS } from '../../constants';
import { VirtualSportsSettingsType } from '../../types';

const useVirtualSportsProviders = () => {
  const defaultSettings: VirtualSportsSettingsType = {};
  const [settings = defaultSettings] = useContext(SiteSettingsContext) as [
    VirtualSportsSettingsType
  ];
  const { virtualSports = {} } = settings || {};
  const { providers } = virtualSports;

  return useMemo(
    () =>
      providers
        ? providers.map((item) => PROVIDERS[item as keyof typeof PROVIDERS])
        : Object.values(PROVIDERS),
    [providers]
  );
};

export default useVirtualSportsProviders;
