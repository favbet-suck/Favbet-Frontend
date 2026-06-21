import { useContext } from 'react';
import { SiteSettingsContext } from '../../store/siteSettings/context';

export const useSiteSettings = () => {
  const [settings] = useContext(SiteSettingsContext);

  return settings;
};
