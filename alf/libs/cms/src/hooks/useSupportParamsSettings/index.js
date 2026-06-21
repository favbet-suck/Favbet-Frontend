import { get } from 'lodash-es';
import { useOtherSettings } from '../../storeSettings';

export const useSupportParamsSettings = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'supportParams', {});
};
