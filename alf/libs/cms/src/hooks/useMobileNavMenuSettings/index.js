import { get } from 'lodash-es';
import { useSiteSettings } from '../useSiteSettings';

export const useMobileNavMenuSettings = () => {
  const settings = useSiteSettings();

  return get(settings, 'mobileNavigation', {});
};
