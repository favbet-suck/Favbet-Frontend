import { get } from 'lodash-es';
import { useSiteSettings } from '@namespace/cms';

export const useGetNumberOfDecimalPlaces = (): number => {
  const { otherSettings } = useSiteSettings();
  return get(otherSettings, 'numberOfDecimalPlaces', 2);
};
