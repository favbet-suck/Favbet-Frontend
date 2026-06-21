import { get } from 'lodash-es';
import { useSiteSettings } from '../useSiteSettings';

export const useSportsSettings = () => {
  const { otherSettings } = useSiteSettings();

  return get(otherSettings, 'sports', {});
};
