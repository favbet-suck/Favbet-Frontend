import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { IS_PRERENDER } from '@namespace/helpers';

export const useIsLazyLoadDisabled = (): boolean => {
  const {
    prerender: { isLazyLoadedDisabled }
  } = useOtherSettings();

  return isLazyLoadedDisabled && IS_PRERENDER;
};
