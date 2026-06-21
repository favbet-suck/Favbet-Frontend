import { useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';

export const useRoutesAsModalOnly = () => {
  const [siteSettings] =
    useContext<[{ routesAsModalOnly: string[] } | undefined]>(
      SiteSettingsContext
    );

  const { routesAsModalOnly = [] } = siteSettings || {};

  return routesAsModalOnly;
};
