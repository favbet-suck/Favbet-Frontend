import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';

export const useFETestsSettings = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'feTests', null);
};
