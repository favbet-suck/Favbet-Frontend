import { get } from 'lodash-es';
import { useOtherSettings } from '../../storeSettings';

export const useValidationSettings = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'validation', {});
};
