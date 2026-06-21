import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';

export const useChangeDefaultFilter = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'isChangeDefaultFilter', false);
};
