import { useOtherSettings } from '@namespace/cms/src/storeSettings/selectors/otherSettings';

export const useURLParamsPrefix = (): string => {
  const { isHashParamsEnabled = false } = useOtherSettings();

  return isHashParamsEnabled ? '#' : '?';
};
