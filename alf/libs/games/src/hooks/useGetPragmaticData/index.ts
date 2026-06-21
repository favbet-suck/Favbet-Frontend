import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';

export const useGetPragmaticData = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'pragmaticData', {});
};
